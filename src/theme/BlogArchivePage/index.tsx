import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import type {ArchiveBlogPost, Props} from '@theme/BlogArchivePage';
import BlogLayout from '@theme/BlogLayout';
import {useCopy} from '@site/src/components/Community';

export default function Archive({archive}: Props) {
  const t = useCopy();
  const years = new Map<string, ArchiveBlogPost[]>();
  for (const post of archive.blogPosts) {
    const year = post.metadata.date.slice(0, 4);
    if (!years.has(year)) years.set(year, []);
    years.get(year)!.push(post);
  }
  return (
    <BlogLayout title={t('历年动态', 'News archive')}>
      {Array.from(years.keys()).sort().reverse().map(year => (
        <section className="journal-year" key={year}>
          <Heading as="h2" id={year}>{year}</Heading>
          <ul>
            {years.get(year)!.map(({metadata: post}) => (
              <li key={post.permalink}>
                <time dateTime={post.date}>{post.date.slice(5, 10)}</time>
                <Link to={post.permalink}>{post.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </BlogLayout>
  );
}
