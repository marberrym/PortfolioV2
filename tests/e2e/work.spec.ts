import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('serves the Work index and does not generate arbitrary study pages', async ({
  page,
  request,
}) => {
  await page.goto('/work/');
  await expect(
    page.getByRole('heading', { name: 'Work', level: 1 }),
  ).toBeVisible();
  const response = await request.get('/work/unpublished-test-slug/');
  expect(response.status()).toBe(404);
});

test('links to the consent audit case study from the full Work card', async ({
  page,
}) => {
  const title = 'Making consent changes auditable in a legacy platform';
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/work/');
  const card = page.getByRole('link', { name: title });
  await expect(card).toHaveAccessibleName(
    /^Making consent changes auditable in a legacy platform I co-designed and implemented audit infrastructure/,
  );
  const cardTitle = card.getByRole('heading', { name: title });
  await expect(card).toHaveCSS('text-decoration-line', 'none');
  expect(
    await cardTitle.evaluate(
      (heading) =>
        heading.getBoundingClientRect().height /
        Number.parseFloat(getComputedStyle(heading).lineHeight),
    ),
  ).toBe(1);
  await card
    .getByText('I co-designed and implemented audit infrastructure', {
      exact: false,
    })
    .click();
  await expect(page).toHaveURL(/\/work\/consent-audit\/$/);
  await expect(
    page.getByRole('heading', { name: title, level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Ownership', level: 2 }),
  ).toBeVisible();
  await expect(
    page.getByText('Work timeframe: August–November 2026'),
  ).toBeVisible();
  await expect(
    page.getByText('We consolidated six legacy deletion paths', {
      exact: false,
    }),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Back to work' }).click();
  await expect(page).toHaveURL(/\/work\/$/);
});

test('excludes the withdrawn incident study from public routes and discovery', async ({
  page,
  request,
}) => {
  const route = '/work/data-integrity-incident/';
  for (const listing of ['/', '/work/']) {
    await page.goto(listing);
    await expect(page.locator(`a[href="${route}"]`)).toHaveCount(0);
  }
  expect((await request.get(route)).status()).toBe(404);
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain(route);
});

test('orders case studies by work period on Work', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/work/');
  const studyLinks = page.getByRole('main').getByRole('list').getByRole('link');
  const workOrder = await studyLinks.evaluateAll((links) =>
    links.map((link) => link.getAttribute('href')),
  );
  const knownOrder = [
    '/work/consent-audit/',
    '/work/shared-experimentation-infrastructure/',
    '/work/multi-channel-subscription-architecture/',
    '/work/ai-assisted-data-intelligence/',
  ];
  expect(
    workOrder.filter((href) => knownOrder.some((known) => known === href)),
  ).toEqual(knownOrder);
});

for (const width of [320, 768, 1440]) {
  test(`aligns homepage impact cards at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const cards = page
      .getByRole('region', { name: 'Engineering impact' })
      .getByRole('listitem');
    await expect(cards).toHaveCount(4);
    const boxes = await cards.evaluateAll((items) =>
      items.map((item) => {
        const card = item.querySelector('a');
        if (!card) throw new Error('Missing study link');
        const { x, y, width, height } = card.getBoundingClientRect();
        return {
          x,
          y,
          width,
          height,
          full:
            width === item.getBoundingClientRect().width &&
            height === item.getBoundingClientRect().height,
        };
      }),
    );
    expect(
      boxes.every((box) => box.full && box.height === boxes[0].height),
    ).toBe(true);
    expect(new Set(boxes.map((box) => box.x)).size).toBe(width === 320 ? 1 : 2);
    expect(new Set(boxes.map((box) => box.y)).size).toBe(width === 320 ? 4 : 2);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`keeps qualified highlights accessible from cards through details in ${colorScheme} mode`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.setViewportSize({
      width: colorScheme === 'dark' ? 320 : 1280,
      height: 800,
    });
    await page.goto('/');
    const selected = page.getByRole('region', {
      name: 'Engineering impact',
    });
    await expect(
      selected.getByRole('link', { name: /6 legacy deletion paths/ }),
    ).toHaveAccessibleName(/Consolidated into one audited operation/);
    for (const [slug, label, second] of [
      [
        'consent-audit',
        '6 legacy deletion paths',
        'Live consent audit coverage',
      ],
      [
        'shared-experimentation-infrastructure',
        '7 product areas',
        'Cross-team adoption',
      ],
      [
        'multi-channel-subscription-architecture',
        '3 channels',
        'Architecture reuse',
      ],
      [
        'ai-assisted-data-intelligence',
        '100% of applicable users',
        'Sustained adoption',
      ],
    ]) {
      await page.goto('/work/');
      const card = page.getByRole('link', { name: new RegExp(label) });
      await expect(card).toHaveAttribute('href', `/work/${slug}/`);
      await expect(card.getByText(label, { exact: true })).toBeVisible();
      await card.press('Enter');
      const highlights = page.getByRole('list', { name: 'Impact highlights' });
      await expect(highlights.getByRole('listitem')).toHaveCount(2);
      const heights = await highlights
        .locator('li > div')
        .evaluateAll((cards) =>
          cards.map((card) => card.getBoundingClientRect().height),
        );
      expect(heights).toHaveLength(2);
      expect(heights[0]).toBe(heights[1]);
      await expect(highlights.getByText(label, { exact: true })).toBeVisible();
      await expect(highlights.getByText(second, { exact: true })).toBeVisible();
      await expect(highlights.getByRole('link')).toHaveCount(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
  });
}
