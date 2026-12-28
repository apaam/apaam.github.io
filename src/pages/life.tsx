import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {Journal, useCopy} from '../components/Community';
import s from './index.module.css';

const address = 'laizhengsh@mail.sysu.edu.cn';

export default function Life() {
  const t = useCopy();
  const title = t('小组生活', 'Life at APAAM');
  const intro = t(
    '一起搭过的模型，讲给学弟学妹的故事，毕业时没说完的话。这里收藏着大家一起度过的日子。',
    'Models we built together, stories we shared with younger students and the things we meant to say before graduation.',
  );
  const letters = [
    t('想记下的平常一天', 'An ordinary day I’ll remember'),
    t('想谢谢的一位伙伴', 'Someone I’d like to thank'),
    t('毕业后的第一封信', 'My first letter after graduation'),
  ];
  return (
    <Layout title={title} description={intro}>
      <main className={s.main}>
        <div className={s.wrap}>
          <header className={s.journalHeader}>
            <div>
              <p className={s.kicker}>{t('APAAM 手记', 'Group journal')}</p>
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
              <h2>{t('寄一张明信片', 'Send a postcard')}</h2>
              <p>{t('选个话题，写封邮件给课题组。', 'Pick a subject to email the group.')}</p>
              {letters.map(subject => (
                <a key={subject} href={'mailto:' + address + '?subject=' + encodeURIComponent('APAAM · ' + subject)}>
                  {subject} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </aside>
          </header>
          <Journal/>
          <div className={s.invite}>
            <div>
              <h2>{t('还有哪一刻，你想留下来？', 'What else would you like to remember?')}</h2>
              <p>{t(
                '一段回忆、一张手稿或一张合影都好。来信时请注明哪些内容可以公开。分享照片前，请先征得出镜伙伴的同意。',
                'Send a memory, sketch or photo. Tell us what we may publish and ask everyone pictured for permission first.',
              )}</p>
              <a href={'mailto:' + address}>{address}</a>
            </div>
            <Link className={s.more} to="/docs/people/alumni">{t('看看毕业的伙伴', 'Catch up with alumni')} →</Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
