import {MDXProvider} from '@mdx-js/react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import MDXComponents from '@theme/MDXComponents';
import TOC from '@theme/TOC';
import TOCCollapsible from '@theme/TOCCollapsible';
import ContentVisibility from '@theme/ContentVisibility';
import type {Props} from '@theme/DocItem/Layout';
import SectionHeader from '@site/src/components/SectionHeader';

// The cover renders the document title, including titles derived from Markdown.
const components = {...MDXComponents, h1: () => null};

export default function DocItemLayout({children}: Props) {
  const {metadata, frontMatter, toc} = useDoc();
  const {id, title} = metadata;
  const longForm = id.startsWith('research/') && !id.endsWith('/index');
  const maxLevel = longForm ? 2 : frontMatter.toc_max_heading_level;
  const outline = {toc, minHeadingLevel: frontMatter.toc_min_heading_level, maxHeadingLevel: maxLevel};
  const hasOutline = !frontMatter.hide_table_of_contents && toc.length >= 4;
  const wide = (id.endsWith('/index') && !['about/index', 'resources/index'].includes(id))
    || ['people/alumni', 'research/projects', 'publications/awards'].includes(id);

  return (
    <>
      <SectionHeader id={id} title={title} intro={frontMatter.description}/>
      <div className={'section-body' + (hasOutline ? ' with-outline' : wide ? ' wide' : '')}>
        <article>
          <ContentVisibility metadata={metadata}/>
          {hasOutline && <TOCCollapsible {...outline} className="compact-outline"/>}
          <div className="theme-doc-markdown markdown">
            <MDXProvider components={components}>{children}</MDXProvider>
          </div>
        </article>
        {hasOutline && <aside className="reading-outline"><TOC {...outline}/></aside>}
      </div>
    </>
  );
}
