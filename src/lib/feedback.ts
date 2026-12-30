/**
 * Anonymous reader feedback client for static Docusaurus sites.
 * Posts to the shared Xiaohe feedback sink (api.xiaohe.team/feedback/v1/feedback),
 * bucketed by product_id.
 */

export const FEEDBACK_ENDPOINT = 'https://api.xiaohe.team/feedback/v1/feedback';
export const MAX_FEEDBACK_MESSAGE = 4000;
export const MAX_FEEDBACK_CONTACT = 200;
export const MAX_FEEDBACK_ATTACHMENTS = 3;
export const MAX_FEEDBACK_ATTACHMENT_BYTES = 5 * 1024 * 1024;

export type FeedbackCategory = 'bug' | 'idea' | 'other';

export interface FeedbackClientInfo {
  app_version: string;
  platform: string;
  user_agent: string;
  locale: string;
  theme: string;
  extra?: Record<string, unknown>;
}

export interface FeedbackPayload {
  category: FeedbackCategory;
  message: string;
  contact: string;
  install_id: string;
  product_id: string;
  publish: boolean;
  client: FeedbackClientInfo;
}

export interface FeedbackAttachment {
  file: File;
  filename: string;
}

const INSTALL_ID_KEY = 'site.feedback.install_id';

function createInstallId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `web_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function getOrCreateInstallId(): string {
  if (typeof window === 'undefined') return '';
  try {
    const existing = window.localStorage.getItem(INSTALL_ID_KEY)?.trim() ?? '';
    if (existing && existing.length <= 64) return existing;
    const fresh = createInstallId();
    window.localStorage.setItem(INSTALL_ID_KEY, fresh);
    return fresh;
  } catch {
    return createInstallId();
  }
}

export function isAcceptedImage(file: File): boolean {
  if (file.type.startsWith('image/')) return true;
  return /\.(png|jpe?g|webp|gif)$/i.test(file.name);
}

function parseErrorMessage(status: number, body: string): string {
  const trimmed = body.trim();
  if (
    trimmed &&
    trimmed.length < 180 &&
    !trimmed.startsWith('<') &&
    !trimmed.startsWith('{')
  ) {
    return trimmed;
  }
  return `HTTP ${status}`;
}

export async function submitSiteFeedback(input: {
  productId: string;
  category: FeedbackCategory;
  message: string;
  contact: string;
  locale: string;
  theme: string;
  pageUrl: string;
  pagePath: string;
  pageTitle: string;
  attachments?: FeedbackAttachment[];
}): Promise<{id: string}> {
  const payload: FeedbackPayload = {
    category: input.category,
    message: input.message.trim().slice(0, MAX_FEEDBACK_MESSAGE),
    contact: input.contact.trim().slice(0, MAX_FEEDBACK_CONTACT),
    install_id: getOrCreateInstallId().slice(0, 64),
    product_id: input.productId.slice(0, 64),
    publish: false,
    client: {
      app_version: 'web',
      platform: 'web',
      user_agent:
        typeof navigator !== 'undefined'
          ? navigator.userAgent.slice(0, 512)
          : '',
      locale: input.locale.slice(0, 32),
      theme: input.theme.slice(0, 32),
      extra: {
        url: input.pageUrl.slice(0, 512),
        path: input.pagePath.slice(0, 256),
        title: input.pageTitle.slice(0, 200),
      },
    },
  };

  const files = input.attachments ?? [];
  let res: Response;

  if (files.length > 0) {
    const form = new FormData();
    form.append('category', payload.category);
    form.append('message', payload.message);
    form.append('contact', payload.contact);
    form.append('install_id', payload.install_id);
    form.append('product_id', payload.product_id);
    form.append('client', JSON.stringify(payload.client));
    for (const item of files) {
      form.append('screenshots', item.file, item.filename);
    }
    res = await fetch(FEEDBACK_ENDPOINT, {
      method: 'POST',
      body: form,
    });
  } else {
    res = await fetch(FEEDBACK_ENDPOINT, {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify(payload),
    });
  }

  const text = await res.text();
  if (!res.ok) {
    throw new Error(parseErrorMessage(res.status, text));
  }

  let parsed: {id?: unknown};
  try {
    parsed = JSON.parse(text) as {id?: unknown};
  } catch {
    throw new Error(`HTTP ${res.status}`);
  }
  if (typeof parsed.id !== 'string' || !parsed.id) {
    throw new Error(`HTTP ${res.status}`);
  }
  return {id: parsed.id};
}
