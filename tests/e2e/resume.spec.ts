import { readFile } from 'node:fs/promises';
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
    const source = await readFile(
      new URL(
        '../../public/resume/matthew-marberry-resume.pdf',
        import.meta.url,
      ),
    );
    expect(source.subarray(0, 5).toString()).toBe('%PDF-');
    expect(await readFile(await download.path())).toEqual(source);
  });
}
