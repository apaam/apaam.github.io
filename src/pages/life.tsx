import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {Journal, useCopy} from '../components/Community';
import s from './index.module.css';

const address = 'laizhengsh@mail.sysu.edu.cn';

export default function Life() {
  const t = useCopy();
  const title = t('小组生活', 'Life at APAAM');
  const intro = t(
    '课题组的日常记录，包括学生作品、交流活动和毕业近况。',
    'Student projects, outreach and graduation news from APAAM.',
  );
  const letters = [
    t('日常见闻', 'Everyday life'),
    t('学习与项目经验', 'Lessons from a project'),
    t('毕业近况', 'Alumni news'),
  ];
  return (
    <Layout title={title} description={intro}>
      <main className={s.main}>
        <div className={s.wash}>
          <header className={s.wrap + ' ' + s.journalHeader}>
            <div>
              <p className={s.kicker}>{t('APAAM', 'APAAM')}</p>
              <h1>{title}</h1>
              <p className={s.intro}>{intro}</p>
              <Link to="/blog">{t('全部文章与动态', 'All posts and news')} →</Link>
            </div>
            <aside className={s.postcard}>
              <svg viewBox="0 0 56 52" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path strokeDasharray="3 2" d="M11 4h39v44H11z"/>
                <path d="M15 8h31v36H15zM18 36l7-10 6 6 5-8 7 12H18zM1 22q6-4 12 0t12 0M1 17q6-4 12 0t12 0"/>
                <circle cx="35" cy="17" r="4"/>
              </svg>
              <h2>{t('分享近况', 'Send an update')}</h2>
              <p>{t('选择主题，用邮件投稿。', 'Pick a subject to email the group.')}</p>
              {letters.map(subject => (
                <a key={subject} href={'mailto:' + address + '?subject=' + encodeURIComponent('APAAM · ' + subject)}>
                  {subject} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </aside>
          </header>
        </div>
        <div className={s.wrap}>
          <Journal/>
          <div className={s.invite}>
            <div>
              <h2>{t('投稿说明', 'Contributing a story')}</h2>
              <p>{t(
                '欢迎成员和毕业生分享文字、手稿或照片。来信请注明可公开的内容，照片请先征得出镜者同意。',
                'Send a memory, sketch or photo. Tell us what we may publish and ask everyone pictured for permission first.',
              )}</p>
              <a href={'mailto:' + address}>{address}</a>
            </div>
            <Link className={s.more} to="/docs/people/alumni">{t('毕业生去向', 'Alumni')} →</Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
