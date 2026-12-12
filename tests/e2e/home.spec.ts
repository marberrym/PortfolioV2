import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('serves meaningful HTML and responsive light and dark styles', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle('Matthew Marberry | Senior Software Engineer');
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

test('shows technical expertise below the hero and links to career evidence', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const expertise = page.getByRole('region', {
    name: 'Technical expertise and leadership',
  });
  await expect(expertise.locator('details[open]')).toHaveCount(0);
  for (const name of [
    'Platform architecture',
    'Operational reliability',
    'Product engineering',
    'Technical leadership',
  ]) {
    await expect(expertise.locator('summary').getByText(name)).toBeVisible();
  }
  const reliability = expertise.locator('details').filter({
    hasText: 'Operational reliability',
  });
  const summary = reliability.locator('summary');
  const description = reliability.locator('p');
  await expect(description).toBeHidden();
  await summary.focus();
  await summary.press('Enter');
  await expect(description).toBeVisible();
  await summary.press('Space');
  await expect(description).toBeHidden();
  expect(await page.locator('body').evaluate((body) => body.scrollWidth)).toBe(
    320,
  );

  const cards = expertise.locator('details');
  const measureHeights = () =>
    cards.evaluateAll((elements) =>
      elements.map((element) => element.getBoundingClientRect().height),
    );
  for (const width of [375, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const toggles = cards.locator('summary');
    for (const card of await cards.all()) {
      if ((await card.getAttribute('open')) !== null) {
        await card.locator('summary').click();
      }
    }
    await expect(cards.locator('p:visible')).toHaveCount(0);
    const collapsedHeights = await measureHeights();

    await toggles.first().click();
    await expect(cards.locator('p:visible')).toHaveCount(1);
    const partialHeights = await measureHeights();
    expect(partialHeights[0]).toBeGreaterThan(collapsedHeights[0]);
    expect(partialHeights.slice(1)).toEqual(collapsedHeights.slice(1));

    for (const toggle of (await toggles.all()).slice(1)) {
      await toggle.click();
    }
    await expect(cards.locator('p:visible')).toHaveCount(4);
    if (width >= 640) {
      expect(new Set(await measureHeights()).size).toBe(1);
    }
    expect(
      await cards.evaluateAll((elements) =>
        elements.every((element) => {
          const content = element.querySelector('p');
          return (
            content &&
            content.getBoundingClientRect().bottom <=
              element.getBoundingClientRect().bottom
          );
        }),
      ),
    ).toBe(true);
    expect(
      await page.locator('body').evaluate((body) => body.scrollWidth),
    ).toBe(width);
  }

  await expertise.getByRole('link', { name: 'View experience' }).click();
  await expect(
    page.getByRole('heading', { name: 'Experience', level: 1 }),
  ).toBeVisible();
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
