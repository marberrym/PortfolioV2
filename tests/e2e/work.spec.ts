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
    /^Making consent changes auditable in a legacy platform I led the legacy-platform work/,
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
    .getByText('I led the legacy-platform work', { exact: false })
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
  await page.getByRole('link', { name: 'Back to work' }).click();
  await expect(page).toHaveURL(/\/work\/$/);
});

test('lists the incident study and distinguishes its publication date from the work timeframe', async ({
  page,
}) => {
  await page.goto('/work/');
  await page
    .getByRole('link', { name: 'Recovering from a data integrity incident' })
    .click();
  await expect(page).toHaveURL(/\/work\/data-integrity-incident\/$/);
  await expect(page.getByText('Published December 3, 2026')).toBeVisible();
  await expect(
    page.getByText('Work timeframe: 2026', { exact: true }),
  ).toBeVisible();
});

test('orders case studies by work period and shows the latest three on Home', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/work/');
  const studyLinks = page.getByRole('main').getByRole('list').getByRole('link');
  const workOrder = await studyLinks.evaluateAll((links) =>
    links.map((link) => link.getAttribute('href')),
  );
  const knownOrder = [
    '/work/consent-audit/',
    '/work/shared-experimentation-infrastructure/',
    '/work/data-integrity-incident/',
    '/work/multi-channel-subscription-architecture/',
    '/work/ai-assisted-data-intelligence/',
  ];
  expect(
    workOrder.filter((href) => knownOrder.some((known) => known === href)),
  ).toEqual(knownOrder);

  await page.goto('/');
  const selected = page.getByRole('region', { name: 'Selected case studies' });
  await expect(selected.locator('li p')).toHaveCount(0);
  const cards = selected.getByRole('list').getByRole('link');
  await expect(cards).toHaveCount(Math.min(3, workOrder.length));
  expect(
    await cards.evaluateAll((links) =>
      links.map((link) => link.getAttribute('href')),
    ),
  ).toEqual(workOrder.slice(0, 3));
  expect(await page.locator('body').evaluate((body) => body.scrollWidth)).toBe(
    375,
  );

  const firstTitle = await cards.first().getByRole('heading').textContent();
  await cards.first().click();
  await expect(
    page.getByRole('heading', { name: firstTitle ?? '', level: 1 }),
  ).toBeVisible();
  await page.goto('/');
  await selected.getByRole('link', { name: 'View all case studies' }).click();
  await expect(page).toHaveURL(/\/work\/$/);
});
