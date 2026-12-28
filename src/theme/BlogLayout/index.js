import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import BlogSidebar from '@theme/BlogSidebar';
import SectionHeader from '@site/src/components/SectionHeader';
import {useCopy} from '@site/src/components/Community';

export default function BlogLayout({sidebar, toc, children, cover, ...layoutProps}) {
  const t = useCopy();
  const {pathname} = useLocation();
  const index = /\/blog\/?$/.test(pathname);
  const archive = /\/blog\/archive\/?$/.test(pathname);
  const showSidebar = !!toc && !!sidebar?.items.length;
  return (
    <Layout {...layoutProps}>
      <div className="journal-pages">
        {cover}
        {archive && <SectionHeader id="blog/index" title={t('历年动态', 'News archive')}/>}
        {index && <SectionHeader id="blog/index" title={t('全部动态', 'News and events')}
          intro={t('按时间浏览课题组的研究进展、学生项目和交流活动。', 'Research news, student projects and events in chronological order.')}/>}
        <nav className="journal-nav" aria-label={t('动态导航', 'News navigation')}>
          {!cover && <Link to="/life">← {t('小组生活', 'Group life')}</Link>}
          {!index && <Link to="/blog">{t('全部动态', 'All news')}</Link>}
          {!archive && <Link to="/blog/archive">{t('按年份浏览', 'Browse by year')}</Link>}
          <Link to="/blog/tags">{t('按主题浏览', 'Browse by topic')}</Link>
        </nav>
        {showSidebar ? (
          <div className="container margin-vert--lg">
            <div className="row">
              <BlogSidebar sidebar={sidebar}/>
              <main className="col col--7">{children}</main>
              <div className="col col--2">{toc}</div>
            </div>
          </div>
        ) : <main className="journal-index">{children}</main>}
      </div>
    </Layout>
  );
}
