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
  const {formattedDate, tags} = metadata;
  const recent = (sidebar?.items ?? []).slice(0, 5);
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
  const {nextItem, prevItem, frontMatter} = metadata;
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
    <BlogLayout sidebar={sidebar} toc={tocEl}>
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
