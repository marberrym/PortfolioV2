import { expect, test } from '@playwright/test';
import { getVisibleSocialLinks } from '../../src/config/socials';
import { profile } from '../../src/data/profile';

test.use({ javaScriptEnabled: false });

test('shows the biography and contact guidance on narrow screens', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  const main = page.getByRole('main');

  await page.goto('/about/');
  await expect(
    main.getByRole('heading', { name: 'About', level: 1 }),
  ).toBeVisible();
  await expect(
    main.getByText(profile.introduction, { exact: true }),
  ).toBeVisible();
  await expect(main.getByText(profile.approach, { exact: true })).toBeVisible();
  await expect(
    main
      .getByRole('region', { name: 'The person behind the keyboard' })
      .getByText(profile.outsideWork),
  ).toBeVisible();
  expect(await page.locator('body').evaluate((body) => body.scrollWidth)).toBe(
    320,
  );

  await page.goto('/contact/');
  await expect(
    main.getByRole('heading', { name: 'Contact', level: 1 }),
  ).toBeVisible();
  await expect(
    main.getByText('I’m happy to talk about engineering roles', {
      exact: false,
    }),
  ).toBeVisible();
  const contactLinks = getVisibleSocialLinks();
  for (const [name, icon] of [
    ['Email Matthew', 'email'],
    ['Connect on LinkedIn', 'linkedin'],
    ['GitHub', 'github'],
  ] as const) {
    const destination = contactLinks.find((link) => link.icon === icon);
    await expect(main.getByRole('link', { name, exact: true })).toHaveAttribute(
      'href',
      destination?.href ?? '',
    );
  }
  await expect(main.getByRole('link').first()).toHaveAccessibleName(
    'Email Matthew',
  );
  await expect(
    main.getByRole('link', { name: 'Download résumé (PDF)' }),
  ).toBeVisible();
  for (const name of ['GitHub', 'Download résumé (PDF)']) {
    const link = main.getByRole('link', { name, exact: true });
    await expect(link.locator('svg[aria-hidden="true"]')).toBeVisible();
    await expect(link).toHaveCSS('text-decoration-line', 'none');
  }
  expect(await page.locator('body').evaluate((body) => body.scrollWidth)).toBe(
    320,
  );
});

test('renders ordered, named profile links across the shared shell and contact pages', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const visible = getVisibleSocialLinks();

  for (const route of ['/about/', '/contact/']) {
    await page.goto(route);
    for (const region of ['banner', 'main', 'contentinfo'] as const) {
      if (route === '/contact/' && region === 'main') continue;
      const list = page
        .getByRole(region)
        .getByRole('list', { name: 'Professional links' });
      const hasResume = route === '/about/' && region === 'main';
      const offset = hasResume ? 1 : 0;
      await expect(list.getByRole('link')).toHaveCount(visible.length + offset);
      for (const [index, link] of visible.entries()) {
        const anchor = list.getByRole('link').nth(index + offset);
        await expect(anchor).toHaveAccessibleName(link.label);
        await expect(anchor).toHaveAttribute('href', link.href);
      }
      if (hasResume) {
        const links = list.getByRole('link');
        const resume = links.first();
        await expect(resume).toHaveAccessibleName('Download résumé (PDF)');
        const bounds = await resume.boundingBox();
        for (const link of await links.all()) {
          const box = await link.boundingBox();
          expect(box?.height).toBe(bounds?.height);
          expect(box?.y).toBe(bounds?.y);
          await expect(link).toHaveCSS('text-decoration-line', 'none');
        }
      }
    }
  }
});

test('mobile profile links are keyboard reachable within the menu', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const header = page.getByRole('banner');
  const profiles = header.getByRole('list', { name: 'Professional links' });
  await expect(profiles).toBeHidden();
  await header.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(profiles).toBeVisible();
  await header.getByRole('link', { name: 'Contact' }).focus();
  await page.keyboard.press('Tab');
  const github = profiles.getByRole('link', { name: 'GitHub' });
  await expect(github).toBeFocused();
  await expect(github).toHaveCSS('outline-color', 'rgb(91, 141, 239)');
  expect(await page.locator('body').evaluate((body) => body.scrollWidth)).toBe(
    320,
  );
});
