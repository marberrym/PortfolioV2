import type { APIRoute } from 'astro';
import { getPublishedPosts } from '../lib/blog';
import { getPublishedCaseStudies } from '../lib/case-studies';
import { canonicalUrl, escapeXml, pages } from '../lib/seo';

export const GET: APIRoute = async ({ site }) => {
  const routes = Object.keys(pages);
  const [studies, posts] = await Promise.all([
    getPublishedCaseStudies(),
    getPublishedPosts(),
  ]);
  const urls = [
    ...routes,
    ...studies.map(({ id }) => `/work/${id}/`),
    ...posts.map(({ data }) => `/blog/${data.slug}/`),
  ]
    .map(
      (route) =>
        `  <url><loc>${escapeXml(canonicalUrl(route, site))}</loc></url>`,
    )
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
