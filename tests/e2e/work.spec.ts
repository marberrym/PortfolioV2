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

test('links to the consent audit case study from Work and the homepage', async ({
  page,
}) => {
  const title = 'Making consent changes auditable in a legacy platform';
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/work/');
  const card = page.getByRole('link', { name: title });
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

  await page.goto('/');
  await page
    .getByRole('link', { name: 'Read the consent audit case study' })
    .click();
  await expect(page).toHaveURL(/\/work\/consent-audit\/$/);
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

  await page.goto('/');
  await page
    .getByRole('link', { name: 'Read the incident response case study' })
    .click();
  await expect(page).toHaveURL(/\/work\/data-integrity-incident\/$/);
});
