import { expect, test } from '@playwright/test';

const origin = 'https://matthew-marberry.com';
const study = '/work/consent-audit/';

test('serves distinct metadata and keeps preview pages out of search indexes', async ({
  page,
  request,
}) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const routes = [
    '/',
    '/about/',
    '/experience/',
    '/work/',
    '/contact/',
    '/projects/',
    study,
  ];

  for (const route of routes) {
    await page.goto(route);
    titles.add(await page.title());
    const description = await page
      .locator('meta[name="description"]')
      .getAttribute('content');
    expect(description).toBeTruthy();
    descriptions.add(description ?? '');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex',
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      origin + route,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      'content',
      origin + route,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      origin + '/brand/social-preview.png',
    );
  }

  expect(titles.size).toBe(routes.length);
  expect(descriptions.size).toBe(routes.length);
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
    'content',
    'article',
  );
  expect((await request.get('/brand/social-preview.png')).ok()).toBe(true);

  await page.goto('/');
  const person = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  expect(JSON.parse(person ?? '{}')).toMatchObject({
    '@type': 'Person',
    name: 'Matthew Marberry',
    jobTitle: 'Senior Software Engineer',
    url: origin + '/',
  });

  await page.goto('/missing-seo-test/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex',
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

test('lists canonical published URLs in the sitemap without promoting it in preview robots.txt', async ({
  request,
}) => {
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  expect(xml).toContain(`<loc>${origin}/</loc>`);
  expect(xml).toContain(`<loc>${origin}${study}</loc>`);
  expect(xml).toContain(`<loc>${origin}/projects/</loc>`);
  expect(xml).not.toMatch(/localhost|404\.html/);
  const robots = await request.get('/robots.txt');
  expect(robots.ok()).toBe(true);
  const text = await robots.text();
  expect(text).toContain('Allow: /');
  expect(text).not.toContain('Sitemap:');
});
