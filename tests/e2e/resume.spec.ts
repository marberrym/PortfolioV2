import { expect, test } from '@playwright/test';

for (const route of ['/', '/about/', '/experience/', '/contact/']) {
  test(`downloads the résumé from ${route}`, async ({ page, request }) => {
    await page.goto(route);
    const link = page.getByRole('link', { name: 'Download résumé (PDF)' });
    await expect(link).toBeVisible();

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      link.click(),
    ]);
    expect(download.suggestedFilename()).toBe('matthew-marberry-resume.pdf');
    expect(await download.failure()).toBeNull();

    const response = await request.get(download.url());
    expect(response.ok()).toBe(true);
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  });
}
