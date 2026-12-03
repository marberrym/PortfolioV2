import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('shows current projects and their public destinations on a narrow screen', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/projects/');
  const main = page.getByRole('main');

  await expect(
    main.getByRole('heading', { name: 'Projects', level: 1 }),
  ).toBeVisible();
  await expect(
    main.getByRole('heading', { name: 'Stratyra', level: 2 }),
  ).toBeVisible();
  await expect(main.getByText('In development', { exact: true })).toBeVisible();
  await expect(
    main.getByRole('link', { name: 'Visit Stratyra’s public site' }),
  ).toHaveAttribute('href', 'https://stratyra.com/');
  await expect(
    main.getByRole('heading', { name: 'Portfolio V2', level: 2 }),
  ).toBeVisible();
  await expect(
    main.getByRole('link', { name: 'View Portfolio V2 on GitHub' }),
  ).toHaveAttribute('href', 'https://github.com/marberrym/PortfolioV2');
  expect(await page.locator('body').evaluate((body) => body.scrollWidth)).toBe(
    320,
  );
});

test('uses the matching Stratyra mark for system and explicit themes', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/projects/');
  const card = page.getByRole('article').filter({
    has: page.getByRole('heading', { name: 'Stratyra' }),
  });
  const light = card.locator('img[src$="stratyra-logo-light-mode.svg"]');
  const dark = card.locator('img[src$="stratyra-logo-dark-mode.svg"]');
  await expect(light).toBeVisible();
  await expect(dark).toBeHidden();

  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(dark).toBeVisible();
  await expect(light).toBeHidden();
  await page.evaluate(() => {
    document.documentElement.dataset.theme = 'light';
  });
  await expect(light).toBeVisible();
  await expect(dark).toBeHidden();
});
