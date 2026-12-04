import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('shares the shell and marks the current route on desktop', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const routes = [
    ['Work', '/work/'],
    ['Experience', '/experience/'],
    ['Projects', '/projects/'],
    ['Blog', '/blog/'],
    ['About', '/about/'],
    ['Contact', '/contact/'],
  ] as const;

  for (const [label, path] of routes) {
    const nav = page.getByRole('navigation', { name: 'Primary' });
    await nav.getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();
    await expect(
      page.getByRole('main').getByRole('heading', { level: 1, name: label }),
    ).toBeVisible();
    await expect(page).toHaveTitle(new RegExp(`^${label} `));
    const active = nav.getByRole('link', { name: label });
    await expect(active).toHaveCSS('text-decoration-line', 'none');
    await expect(active).toHaveCSS('color', 'rgb(91, 141, 239)');
    await expect(active).toHaveCSS('background-color', 'rgb(28, 37, 48)');
    await expect(active).toHaveAttribute('aria-current', 'page');
  }
});

test('skip link and mobile menu work with the keyboard at 320px', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  const main = page.getByRole('main');
  await page.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  await expect(skip).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('Enter');
  await expect(main).toBeFocused();

  await page.goto('/');
  const menu = page.getByRole('banner').locator('summary');
  const navigation = page.getByRole('navigation', { name: 'Primary' });
  await expect(navigation).toBeHidden();
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(navigation).toBeVisible();
  expect(await page.locator('body').evaluate((body) => body.scrollWidth)).toBe(
    320,
  );
  await page.keyboard.press('Tab');
  await expect(navigation.getByRole('link', { name: 'Work' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/work/');
  await expect(navigation).toBeHidden();
});

test('renders a helpful static error page', async ({ page }) => {
  await page.goto('/missing-page/');
  await expect(
    page.getByRole('heading', { name: 'Page not found' }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'return to the homepage' }),
  ).toHaveAttribute('href', '/');
});
