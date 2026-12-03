import { expect, test } from '@playwright/test';
import { experience } from '../../src/data/experience';

test.use({ javaScriptEnabled: false });

test('renders approved experience and Tensure role progression without JavaScript', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/experience/');
  const timeline = page.getByRole('list', {
    name: 'Software engineering experience, most recent first',
  });
  const entries = timeline
    .getByRole('listitem')
    .filter({ has: page.getByRole('heading', { level: 2 }) });
  await expect(entries).toHaveCount(experience.length);

  for (const [
    index,
    { employer, roles, description, start, end },
  ] of experience.entries()) {
    const entry = entries.nth(index);
    await expect(entry.getByRole('heading', { name: employer })).toBeVisible();
    await expect(entry.locator('time').first()).toHaveAttribute(
      'datetime',
      start,
    );
    if (end) {
      await expect(entry.locator('time').last()).toHaveAttribute(
        'datetime',
        end,
      );
    } else {
      await expect(entry.getByText('Present', { exact: true })).toBeVisible();
    }
    await expect(entry.getByText(description, { exact: true })).toBeVisible();
    for (const role of roles) {
      await expect(entry.getByText(role, { exact: true })).toBeVisible();
    }
  }

  const tensure = entries.filter({
    has: page.getByRole('heading', { name: 'Tensure Consulting' }),
  });
  await expect(tensure.getByRole('list').getByRole('listitem')).toHaveText([
    'Software Engineer',
    'Lead Software Engineer',
  ]);

  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 780 });
    expect(
      await page.locator('body').evaluate((body) => body.scrollWidth),
    ).toBe(width);
  }
});
