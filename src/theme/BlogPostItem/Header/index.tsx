import {useDateTimeFormat} from '@docusaurus/theme-common/internal';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import BlogPostItemHeaderTitle from '@theme/BlogPostItem/Header/Title';

export default function PostHeader() {
  const {metadata, isBlogPostPage} = useBlogPost();
  const date = useDateTimeFormat({year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'});
  // Individual posts already have a title and byline in the illustrated cover.
  if (isBlogPostPage) return null;
  return (
    <header>
      <BlogPostItemHeaderTitle/>
      <div className="journal-byline">
        <time dateTime={metadata.date}>{date.format(new Date(metadata.date))}</time>
      </div>
    </header>
  );
}
