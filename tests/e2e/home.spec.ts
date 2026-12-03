import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('serves meaningful HTML and responsive light and dark styles', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle('Matthew Marberry | Portfolio V2');
  const heading = page.getByRole('heading', {
    level: 1,
    name: 'Making complex systems safer to change.',
  });
  await expect(heading).toBeVisible();
  const main = page.getByRole('main');
  await expect(main.getByText('Matthew Marberry')).toBeVisible();
  const portrait = main.getByRole('img', {
    name: 'Portrait of Matthew Marberry',
  });
  await expect(portrait).toBeVisible();
  await portrait.evaluate((element) => (element as HTMLImageElement).decode());
  const mobileWidth = (await portrait.boundingBox())?.width ?? 0;
  expect(mobileWidth).toBeGreaterThan(300);
  await page.setViewportSize({ width: 320, height: 812 });
  expect((await portrait.boundingBox())?.width).toBeLessThan(mobileWidth);
  await page.setViewportSize({ width: 375, height: 812 });
  await expect(
    main.getByText(
      'I’m a Senior Software Engineer based in the Atlanta area.',
      { exact: false },
    ),
  ).toBeVisible();
  await expect(
    main.getByRole('link', { name: 'Get in touch' }),
  ).toHaveAttribute('href', '/contact/');
  await expect(main.getByRole('link', { name: 'View GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/marberrym',
  );
  expect(await page.locator('body').evaluate((body) => body.scrollWidth)).toBe(
    375,
  );
  await expect(
    page.getByRole('switch', { name: 'Dark mode', includeHidden: true }),
  ).toBeHidden();
  await expect(heading).toHaveCSS('font-size', '36px');
  await expect(page.locator('body')).toHaveCSS(
    'background-color',
    'rgb(255, 255, 255)',
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex',
  );

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(heading).toHaveCSS('font-size', '60px');
  await expect(portrait).toBeVisible();
  await expect(page.locator('body')).toHaveCSS(
    'background-color',
    'rgb(11, 15, 20)',
  );
});

test('advertises and serves both favicon formats', async ({
  page,
  request,
}) => {
  await page.goto('/');

  const icons = [
    { type: 'image/svg+xml', sizes: 'any', filename: 'favicon.svg' },
    { sizes: '16x16 32x32 48x48', filename: 'favicon.ico' },
  ];

  for (const { type, sizes, filename } of icons) {
    const link = page.locator(`link[rel="icon"][sizes="${sizes}"]`);
    const href = await link.getAttribute('href');
    const url = new URL(href ?? '', page.url());
    expect(url.pathname.split('/').at(-1)).toBe(filename);
    const response = await request.get(url.href);
    expect(response.ok()).toBe(true);
    if (type) {
      expect(response.headers()['content-type']).toContain(type);
    }
  }
});
