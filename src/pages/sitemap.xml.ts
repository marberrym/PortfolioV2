import type { APIRoute } from 'astro';
import { getPublishedCaseStudies } from '../lib/case-studies';
import { canonicalUrl, pages } from '../lib/seo';

export const GET: APIRoute = async ({ site }) => {
  const routes = Object.keys(pages).filter((route) => !pages[route]?.noindex);
  const studies = await getPublishedCaseStudies();
  const urls = [...routes, ...studies.map(({ id }) => `/work/${id}/`)]
    .map(
      (route) =>
        `  <url><loc>${canonicalUrl(route, site).replaceAll('&', '&amp;')}</loc></url>`,
    )
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
