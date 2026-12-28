/**
 * Swizzled BlogPostPage (from @docusaurus/theme-classic).
 *
 * Change: when the post has no `## ` headings (toc empty), fall back to a
 * right rail with post info + recent posts, so every post page keeps the
 * left/right two-rail layout of the docs pages (e.g. 关于).
 */
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {HtmlClassNameProvider, ThemeClassNames} from '@docusaurus/theme-common';
import {
  BlogPostProvider,
  useBlogPost,
} from '@docusaurus/plugin-content-blog/client';
import SectionHeader from '@site/src/components/SectionHeader';
import {useDateTimeFormat} from '@docusaurus/theme-common/internal';
import BlogLayout from '@theme/BlogLayout';
import BlogPostItem from '@theme/BlogPostItem';
import BlogPostPaginator from '@theme/BlogPostPaginator';
import BlogPostPageMetadata from '@theme/BlogPostPage/Metadata';
import BlogPostPageStructuredData from '@theme/BlogPostPage/StructuredData';
import TOC from '@theme/TOC';
import ContentVisibility from '@theme/ContentVisibility';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/** Right rail for posts without headings: date, tags, recent posts. */
function BlogPostRail({sidebar}) {
  const {metadata} = useBlogPost();
  const {i18n} = useDocusaurusContext();
  const zh = i18n.currentLocale === 'zh';
  const {date, tags} = metadata;
  const formattedDate = new Date(date).toLocaleDateString(zh ? 'zh-CN' : 'en-US', {
    timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric',
  });
  const recent = (sidebar?.items ?? []).filter(item => item.permalink !== metadata.permalink).slice(0, 3);
  return (
    <div className="blog-rail">
      <div className="blog-rail-block">
        <p className="blog-rail-title">{zh ? '本文信息' : 'About this post'}</p>
        <p className="blog-rail-line">{formattedDate}</p>
        {tags.length > 0 ? (
          <p className="blog-rail-line blog-rail-tags">
            {tags.map(({label, permalink: tagLink}) => (
              <Link key={tagLink} to={tagLink}>
                {label}
              </Link>
            ))}
          </p>
        ) : null}
      </div>
      {recent.length > 0 ? (
        <div className="blog-rail-block">
          <p className="blog-rail-title">{zh ? '近期文章' : 'Recent posts'}</p>
          <ul className="blog-rail-list">
            {recent.map((item) => (
              <li key={item.permalink}>
                <Link to={item.permalink}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function BlogPostPageContent({sidebar, children}) {
  const {metadata, toc} = useBlogPost();
  const {nextItem, prevItem, frontMatter, date, authors, title} = metadata;
  const formatter = useDateTimeFormat({year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'});
  const cover = (
    <SectionHeader id="blog/post" title={title} intro={
      <span className="journal-byline">
        <time dateTime={date}>{formatter.format(new Date(date))}</time>
        {authors.map(({name, page, url}) => {
          const href = page?.permalink || url;
          return href ? <Link key={href} to={href}>{name}</Link> : <span key={name}>{name}</span>;
        })}
      </span>
    }/>
  );
  const {
    hide_table_of_contents: hideTableOfContents,
    toc_min_heading_level: tocMinHeadingLevel,
    toc_max_heading_level: tocMaxHeadingLevel,
  } = frontMatter;
  const tocEl =
    !hideTableOfContents && toc.length > 0 ? (
      <TOC
        toc={toc}
        minHeadingLevel={tocMinHeadingLevel}
        maxHeadingLevel={tocMaxHeadingLevel}
      />
    ) : (
      <BlogPostRail sidebar={sidebar} />
    );
  return (
    <BlogLayout sidebar={sidebar} toc={tocEl} cover={cover}>
      <ContentVisibility metadata={metadata} />

      <BlogPostItem>{children}</BlogPostItem>

      {(nextItem || prevItem) && (
        <BlogPostPaginator nextItem={nextItem} prevItem={prevItem} />
      )}
    </BlogLayout>
  );
}

export default function BlogPostPage(props) {
  const BlogPostContent = props.content;
  return (
    <BlogPostProvider content={props.content} isBlogPostPage>
      <HtmlClassNameProvider
        className={clsx(
          ThemeClassNames.wrapper.blogPages,
          ThemeClassNames.page.blogPostPage,
        )}>
        <BlogPostPageMetadata />
        <BlogPostPageStructuredData />
        <BlogPostPageContent
          sidebar={props.sidebar}
          toc={props.toc}>
          <BlogPostContent />
        </BlogPostPageContent>
      </HtmlClassNameProvider>
    </BlogPostProvider>
  );
}
