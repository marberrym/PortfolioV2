import { expect, test } from '@playwright/test';
import { engineeringPrinciples } from '../../src/data/engineering-philosophy';

test.use({ javaScriptEnabled: false });

test('shows the five About sections and six principles without overflow', async ({
  page,
}) => {
  const sections = [
    'Beyond the code',
    'From engineer to technical leader',
    'How I approach engineering',
    'The person behind the keyboard',
    'Let’s build something meaningful',
  ];
  await page.goto('/about/');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 2 })).toHaveText(sections);
  const philosophy = main.getByRole('region', { name: sections[2] });
  await expect(philosophy.getByRole('heading', { level: 3 })).toHaveText(
    engineeringPrinciples.map(({ title }) => title),
  );
  await expect(philosophy.getByRole('img')).toHaveCount(0);

  for (const { width, theme, columns } of [
    { width: 320, theme: 'light', columns: 1 },
    { width: 768, theme: 'dark', columns: 2 },
    { width: 1280, theme: 'light', columns: 2 },
  ] as const) {
    await page.emulateMedia({ colorScheme: theme });
    await page.setViewportSize({ width, height: 800 });
    const grid = philosophy.getByRole('list');
    expect(
      await grid.evaluate(
        (element) =>
          getComputedStyle(element).gridTemplateColumns.split(' ').length,
      ),
    ).toBe(columns);
    const cards = philosophy.locator('li > div');
    await expect(cards).toHaveCount(6);
    for (const card of await cards.all()) {
      await expect(card).toHaveCSS(
        'padding-bottom',
        width < 640 ? '12px' : '16px',
      );
      await expect(card.getByRole('paragraph')).toBeVisible();
    }
    expect(
      await page.locator('body').evaluate((body) => body.scrollWidth),
    ).toBe(width);
  }
});
