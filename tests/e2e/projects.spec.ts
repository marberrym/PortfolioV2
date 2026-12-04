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
    main.getByRole('heading', { name: 'Portfolio V2', level: 2 }),
  ).toBeVisible();
  await expect(
    main.getByRole('link', { name: 'View Portfolio V2 on GitHub' }),
  ).toHaveAttribute('href', 'https://github.com/marberrym/PortfolioV2');
  await expect(main.getByRole('link', { name: /stratyra/i })).toHaveCount(0);
  expect(await page.locator('body').evaluate((body) => body.scrollWidth)).toBe(
    320,
  );
});
