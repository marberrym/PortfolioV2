import { expect, test } from '@playwright/test';

test('toggles by keyboard, persists before body parsing, and restores system preference', async ({
  page,
}) => {
  const errors: Error[] = [];
  page.on('pageerror', (error) => errors.push(error));

  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/');
  const header = page.getByRole('banner');
  const home = header.getByRole('link', { name: 'Matthew Marberry home' });
  const toggle = header.getByRole('switch', { name: 'Dark mode' });
  await expect(home).toBeVisible();
  await expect(home.locator('span')).toHaveCSS(
    'mask-image',
    /mm-wordmark\.svg/,
  );
  expect(await page.locator('body').evaluate((body) => body.scrollWidth)).toBe(
    320,
  );
  const system = page.getByRole('button', { name: 'Use system' });
  const track = toggle.locator('[aria-hidden="true"]').first();
  const html = page.locator('html');
  const body = page.locator('body');

  await expect(toggle).not.toBeChecked();
  await expect(system).toHaveAttribute('aria-pressed', 'true');
  await expect(body).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(home).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(header.locator('summary')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveCSS('outline-color', 'rgb(36, 89, 184)');
  await expect(track).toHaveCSS('border-top-color', 'rgb(100, 116, 139)');
  await page.keyboard.press('Space');
  await expect(toggle).toBeChecked();
  await expect(system).toHaveAttribute('aria-pressed', 'false');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(body).toHaveCSS('background-color', 'rgb(11, 15, 20)');
  await expect(toggle).toHaveCSS('outline-color', 'rgb(91, 141, 239)');
  await expect(track).toHaveCSS('border-top-color', 'rgb(100, 116, 139)');
  await expect(track).toHaveCSS('transition-duration', '0s');

  await page.addInitScript(() => {
    const observer = new MutationObserver((mutations) => {
      if (
        mutations.some(({ attributeName }) => attributeName === 'data-theme')
      ) {
        document.documentElement.dataset.themeAppliedInHead = String(
          !document.body,
        );
        observer.disconnect();
      }
    });
    observer.observe(document, { attributes: true, subtree: true });
  });
  await page.reload();
  await expect(html).toHaveAttribute('data-theme-applied-in-head', 'true');
  await expect(toggle).toBeChecked();
  await expect(body).toHaveCSS('background-color', 'rgb(11, 15, 20)');

  await page.emulateMedia({ colorScheme: 'dark' });
  await toggle.click();
  await expect(body).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await page.reload();
  await expect(toggle).not.toBeChecked();
  await system.click();
  await expect(system).toHaveAttribute('aria-pressed', 'true');
  await expect(toggle).toBeChecked();
  await expect(body).toHaveCSS('background-color', 'rgb(11, 15, 20)');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(toggle).not.toBeChecked();
  await expect(body).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await page.reload();
  await expect(system).toHaveAttribute('aria-pressed', 'true');
  expect(errors).toEqual([]);
});

test('applies the current theme when storage is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Storage is blocked', 'SecurityError');
      },
    });
  });

  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const toggle = page.getByRole('switch', { name: 'Dark mode' });
  await expect(toggle).not.toBeChecked();
  await toggle.click();
  await expect(page.locator('body')).toHaveCSS(
    'background-color',
    'rgb(11, 15, 20)',
  );
  await page.reload();
  await expect(toggle).not.toBeChecked();
});
