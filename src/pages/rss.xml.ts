import type { APIRoute } from 'astro';
import { profile } from '../data/profile';
import { getPublishedPosts } from '../lib/blog';
import { canonicalUrl, escapeXml } from '../lib/seo';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPublishedPosts();
  const blog = canonicalUrl('/blog/', site);
  const feed = canonicalUrl('/rss.xml', site);
  const items = posts
    .map(({ data }) => {
      const url = escapeXml(canonicalUrl(`/blog/${data.slug}/`, site));
      return `<item>
      <title>${escapeXml(data.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escapeXml(data.description)}</description>
      <pubDate>${new Date(data.date).toUTCString()}</pubDate>
      <category>${escapeXml(data.category)}</category>
    </item>`;
    })
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(profile.name)}’s engineering blog</title>
    <link>${escapeXml(blog)}</link>
    <description>Articles on building, operating, and evolving software.</description>
    <language>en</language>
    <atom:link href="${escapeXml(feed)}" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>
`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  );
};
