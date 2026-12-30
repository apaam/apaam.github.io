import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type FormEvent,
} from 'react';
import {createPortal} from 'react-dom';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  MAX_FEEDBACK_ATTACHMENT_BYTES,
  MAX_FEEDBACK_ATTACHMENTS,
  MAX_FEEDBACK_CONTACT,
  MAX_FEEDBACK_MESSAGE,
  isAcceptedImage,
  submitSiteFeedback,
  type FeedbackCategory,
} from '@site/src/lib/feedback';
import styles from './styles.module.css';

const OPEN_EVENT = 'site-feedback:open';

interface FeedbackNavbarItemProps {
  productId?: string;
  ideasUrl?: string;
  mobile?: boolean;
  onClick?: () => void;
}

interface AttachedImage {
  id: string;
  file: File;
  previewUrl: string;
}

const COPY = {
  zh: {
    buttonLabel: '反馈',
    buttonTitle: '意见与留言反馈',
    modalTitle: '留言与反馈',
    modalSubtitle: '发现错误、有改进建议或任何想法，欢迎直接留言。',
    currentPage: '当前页面',
    categoryLabel: '类型',
    categories: {
      other: '留言',
      idea: '建议',
      bug: '纠错 / 问题',
    },
    messageLabel: '内容',
    messagePlaceholder: '请写下你的反馈或问题（支持直接粘贴截图）…',
    contactLabel: '联系方式（选填）',
    contactPlaceholder: '邮箱或微信号，方便回复你',
    attachLabel: '添加截图',
    attachHint: '最多 3 张，单张 ≤ 5 MB',
    attachTypeError: '仅支持 PNG / JPG / WebP / GIF 图片。',
    attachSizeError: '单张图片不能超过 5 MB。',
    attachMaxError: '最多添加 3 张截图。',
    emptyError: '请先填写反馈内容。',
    submit: '发送反馈',
    submitting: '发送中…',
    cancel: '取消',
    close: '关闭',
    ideasLink: '查看公开建议',
    successTitle: '已收到，感谢反馈',
    successBody: '你的留言已提交，我们会尽快查看处理。',
    ticketLabel: '编号',
    sendAnother: '再写一条',
    networkError: '发送失败，请稍后重试。',
    removeImage: '移除图片',
  },
  en: {
    buttonLabel: 'Feedback',
    buttonTitle: 'Send feedback',
    modalTitle: 'Send feedback',
    modalSubtitle:
      'Spotted an issue, have a suggestion, or want to leave a note? Let us know.',
    currentPage: 'Page',
    categoryLabel: 'Type',
    categories: {
      other: 'Message',
      idea: 'Suggestion',
      bug: 'Issue',
    },
    messageLabel: 'Message',
    messagePlaceholder:
      'Write your feedback or question here (you can also paste screenshots)…',
    contactLabel: 'Contact (optional)',
    contactPlaceholder: 'Email or handle if you would like a reply',
    attachLabel: 'Attach image',
    attachHint: 'Up to 3 images, 5 MB each',
    attachTypeError: 'Only PNG, JPG, WebP, or GIF images are supported.',
    attachSizeError: 'Each image must be 5 MB or smaller.',
    attachMaxError: 'You can attach up to 3 images.',
    emptyError: 'Please enter a message before sending.',
    submit: 'Send feedback',
    submitting: 'Sending…',
    cancel: 'Cancel',
    close: 'Close',
    ideasLink: 'Public ideas',
    successTitle: 'Thanks for your feedback',
    successBody: 'Your message has been received.',
    ticketLabel: 'Ref',
    sendAnother: 'Send another',
    networkError: 'Could not send feedback. Please try again later.',
    removeImage: 'Remove image',
  },
} as const;

function QuestionIcon(): React.ReactElement {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9.5 9.25a2.6 2.6 0 0 1 5.05.9c0 1.65-2.55 2.15-2.55 3.6" />
      <circle cx="12" cy="17.1" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CloseIcon(): React.ReactElement {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function PaperclipIcon(): React.ReactElement {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m21.44 11.05-8.49 8.49a5.5 5.5 0 0 1-7.78-7.78l8.49-8.49a3.5 3.5 0 0 1 4.95 4.95l-8.49 8.49a1.5 1.5 0 0 1-2.12-2.12l7.78-7.78" />
    </svg>
  );
}

export default function FeedbackNavbarItem({
  productId = 'xiaohe-webpage',
  ideasUrl,
  mobile = false,
  onClick,
}: FeedbackNavbarItemProps): React.ReactElement {
  const {i18n} = useDocusaurusContext();
  const isZh = i18n.currentLocale.toLowerCase().startsWith('zh');
  const copy = isZh ? COPY.zh : COPY.en;

  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<FeedbackCategory>('other');
  const [message, setMessage] = useState('');
  const [contact, setContact] = useState('');
  const [images, setImages] = useState<AttachedImage[]>([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [pageInfo, setPageInfo] = useState({url: '', path: '', title: ''});

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imagesRef = useRef<AttachedImage[]>(images);
  imagesRef.current = images;

  const clearImages = useCallback(() => {
    for (const img of imagesRef.current) {
      URL.revokeObjectURL(img.previewUrl);
    }
    setImages([]);
  }, []);

  useEffect(() => {
    return () => {
      for (const img of imagesRef.current) {
        URL.revokeObjectURL(img.previewUrl);
      }
    };
  }, []);

  const openDialog = useCallback(() => {
    if (typeof window !== 'undefined') {
      setPageInfo({
        url: window.location.href,
        path: window.location.pathname,
        title: document.title,
      });
    }
    setError('');
    setOpen(true);
  }, []);

  const closeDialog = useCallback(() => {
    if (submitting) return;
    setOpen(false);
    setError('');
  }, [submitting]);

  // Keep a single modal instance owned by the always-mounted desktop navbar item
  // so mobile drawer clicks can close the drawer without unmounting the modal.
  useEffect(() => {
    if (mobile || typeof window === 'undefined') return;
    const handler = () => openDialog();
    window.addEventListener(OPEN_EVENT, handler);
    return () => window.removeEventListener(OPEN_EVENT, handler);
  }, [mobile, openDialog]);

  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDialog();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    const raf = window.requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      window.cancelAnimationFrame(raf);
    };
  }, [open, closeDialog]);

  const addFiles = useCallback(
    (incoming: FileList | File[]) => {
      const candidates = Array.from(incoming);
      if (candidates.length === 0) return;

      const validImages = candidates.filter(isAcceptedImage);
      if (validImages.length === 0) {
        setError(copy.attachTypeError);
        return;
      }

      setError('');
      setImages((prev) => {
        const remaining = MAX_FEEDBACK_ATTACHMENTS - prev.length;
        if (remaining <= 0) {
          setError(copy.attachMaxError);
          return prev;
        }
        const next = [...prev];
        for (const file of validImages.slice(0, remaining)) {
          if (file.size > MAX_FEEDBACK_ATTACHMENT_BYTES) {
            setError(copy.attachSizeError);
            continue;
          }
          next.push({
            id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            file,
            previewUrl: URL.createObjectURL(file),
          });
        }
        if (validImages.length > remaining) {
          setError(copy.attachMaxError);
        }
        return next;
      });
    },
    [copy.attachMaxError, copy.attachSizeError, copy.attachTypeError],
  );

  const handleFileChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (event.target.files?.length) {
        addFiles(event.target.files);
      }
      event.target.value = '';
    },
    [addFiles],
  );

  const handlePaste = useCallback(
    (event: ClipboardEvent<HTMLTextAreaElement>) => {
      const items = event.clipboardData?.items;
      if (!items) return;
      const files: File[] = [];
      for (const item of Array.from(items)) {
        if (!item.type.startsWith('image/')) continue;
        const file = item.getAsFile();
        if (file) files.push(file);
      }
      if (files.length === 0) return;
      event.preventDefault();
      addFiles(files);
    },
    [addFiles],
  );

  const removeImage = useCallback((id: string) => {
    setImages((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
  }, []);

  const resetForAnother = useCallback(() => {
    setTicketId('');
    setMessage('');
    setError('');
    clearImages();
    window.requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
  }, [clearImages]);

  const handleSubmit = useCallback(
    async (event: FormEvent) => {
      event.preventDefault();
      const trimmed = message.trim();
      if (!trimmed) {
        setError(copy.emptyError);
        textareaRef.current?.focus();
        return;
      }

      setSubmitting(true);
      setError('');
      try {
        const theme =
          typeof document !== 'undefined'
            ? document.documentElement.getAttribute('data-theme') || 'light'
            : 'light';
        const res = await submitSiteFeedback({
          productId,
          category,
          message: trimmed,
          contact,
          locale: i18n.currentLocale,
          theme,
          pageUrl: pageInfo.url,
          pagePath: pageInfo.path,
          pageTitle: pageInfo.title,
          attachments: images.map((img, idx) => ({
            file: img.file,
            filename: img.file.name || `screenshot-${idx + 1}.png`,
          })),
        });
        setTicketId(res.id);
        setMessage('');
        clearImages();
      } catch (err) {
        const detail = err instanceof Error ? err.message : '';
        setError(detail ? `${copy.networkError} (${detail})` : copy.networkError);
      } finally {
        setSubmitting(false);
      }
    },
    [
      category,
      clearImages,
      contact,
      copy.emptyError,
      copy.networkError,
      i18n.currentLocale,
      images,
      message,
      pageInfo.path,
      pageInfo.title,
      pageInfo.url,
      productId,
    ],
  );

  if (mobile) {
    return (
      <li className="menu__list-item">
        <button
          type="button"
          className={`menu__link ${styles.mobileTrigger}`}
          onClick={() => {
            onClick?.();
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new CustomEvent(OPEN_EVENT));
            }
          }}
        >
          <QuestionIcon />
          <span>{copy.buttonLabel}</span>
        </button>
      </li>
    );
  }

  const modal =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div
            className={styles.backdrop}
            role="presentation"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeDialog();
            }}
          >
            <div
              className={styles.dialog}
              role="dialog"
              aria-modal="true"
              aria-labelledby="site-feedback-title"
            >
              <div className={styles.header}>
                <div>
                  <h2 id="site-feedback-title" className={styles.title}>
                    {copy.modalTitle}
                  </h2>
                  <p className={styles.subtitle}>{copy.modalSubtitle}</p>
                </div>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={closeDialog}
                  aria-label={copy.close}
                  disabled={submitting}
                >
                  <CloseIcon />
                </button>
              </div>

              {ticketId ? (
                <div className={styles.successBox}>
                  <p className={styles.successTitle}>{copy.successTitle}</p>
                  <p className={styles.successBody}>{copy.successBody}</p>
                  <p className={styles.ticketRef}>
                    {copy.ticketLabel}: <code>{ticketId}</code>
                  </p>
                  <div className={styles.successActions}>
                    <button
                      type="button"
                      className={styles.secondaryBtn}
                      onClick={resetForAnother}
                    >
                      {copy.sendAnother}
                    </button>
                    <button
                      type="button"
                      className={styles.primaryBtn}
                      onClick={closeDialog}
                    >
                      {copy.close}
                    </button>
                  </div>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit}>
                  {pageInfo.path && (
                    <div className={styles.pageContext}>
                      <span className={styles.pageContextLabel}>
                        {copy.currentPage}
                      </span>
                      <code className={styles.pageContextPath}>
                        {pageInfo.path}
                      </code>
                    </div>
                  )}

                  <div
                    className={styles.segmented}
                    role="radiogroup"
                    aria-label={copy.categoryLabel}
                  >
                    {(['other', 'idea', 'bug'] as const).map((item) => (
                      <button
                        key={item}
                        type="button"
                        role="radio"
                        aria-checked={category === item}
                        className={`${styles.segmentBtn} ${
                          category === item ? styles.segmentBtnActive : ''
                        }`}
                        onClick={() => setCategory(item)}
                      >
                        {copy.categories[item]}
                      </button>
                    ))}
                  </div>

                  <div className={styles.field}>
                    <div className={styles.fieldHead}>
                      <label htmlFor="site-feedback-message" className={styles.label}>
                        {copy.messageLabel}
                      </label>
                      <span className={styles.counter}>
                        {message.length} / {MAX_FEEDBACK_MESSAGE}
                      </span>
                    </div>
                    <textarea
                      ref={textareaRef}
                      id="site-feedback-message"
                      className={styles.textarea}
                      rows={4}
                      maxLength={MAX_FEEDBACK_MESSAGE}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onPaste={handlePaste}
                      placeholder={copy.messagePlaceholder}
                      disabled={submitting}
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="site-feedback-contact" className={styles.label}>
                      {copy.contactLabel}
                    </label>
                    <input
                      id="site-feedback-contact"
                      type="text"
                      className={styles.input}
                      maxLength={MAX_FEEDBACK_CONTACT}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={copy.contactPlaceholder}
                      disabled={submitting}
                    />
                  </div>

                  <div className={styles.attachRow}>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      multiple
                      className={styles.hiddenFile}
                      onChange={handleFileChange}
                    />
                    <button
                      type="button"
                      className={styles.attachBtn}
                      onClick={() => fileInputRef.current?.click()}
                      disabled={submitting || images.length >= MAX_FEEDBACK_ATTACHMENTS}
                    >
                      <PaperclipIcon />
                      <span>{copy.attachLabel}</span>
                    </button>
                    <span className={styles.attachHint}>{copy.attachHint}</span>
                  </div>

                  {images.length > 0 && (
                    <div className={styles.previewList}>
                      {images.map((img) => (
                        <div key={img.id} className={styles.previewItem}>
                          <img
                            src={img.previewUrl}
                            alt={img.file.name}
                            className={styles.previewImg}
                          />
                          <button
                            type="button"
                            className={styles.previewRemove}
                            onClick={() => removeImage(img.id)}
                            aria-label={copy.removeImage}
                            disabled={submitting}
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {error && (
                    <p className={styles.errorText} role="alert">
                      {error}
                    </p>
                  )}

                  <div className={styles.footer}>
                    <div className={styles.footerLeft}>
                      {ideasUrl && (
                        <a
                          href={ideasUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.ideasLink}
                        >
                          {copy.ideasLink} ↗
                        </a>
                      )}
                    </div>
                    <div className={styles.footerActions}>
                      <button
                        type="button"
                        className={styles.secondaryBtn}
                        onClick={closeDialog}
                        disabled={submitting}
                      >
                        {copy.cancel}
                      </button>
                      <button
                        type="submit"
                        className={styles.primaryBtn}
                        disabled={submitting}
                      >
                        {submitting ? copy.submitting : copy.submit}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        type="button"
        className={`clean-btn navbar__item ${styles.iconBtn}`}
        onClick={openDialog}
        aria-label={copy.buttonLabel}
        title={copy.buttonTitle}
      >
        <QuestionIcon />
      </button>
      {modal}
    </>
  );
}
