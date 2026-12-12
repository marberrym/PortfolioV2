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
  const subscriptionUrl = await page
    .getByRole('link', { name: 'shared subscription architecture' })
    .evaluate((link) => (link as HTMLAnchorElement).href);
  expect(new URL(subscriptionUrl).pathname).toBe(
    '/work/multi-channel-subscription-architecture/',
  );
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
