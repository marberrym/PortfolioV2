import { expect, test } from '@playwright/test';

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
