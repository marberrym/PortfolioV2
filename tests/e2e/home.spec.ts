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
    name: 'Matthew Marberry',
  });
  await expect(heading).toBeVisible();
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
  await expect(page.locator('body')).toHaveCSS(
    'background-color',
    'rgb(11, 15, 20)',
  );
});
