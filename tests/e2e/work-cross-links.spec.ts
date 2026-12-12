import { expect, test } from '@playwright/test';

const consent = 'Making consent changes auditable in a legacy platform';
const subscription = 'Designing subscription logic for more than one channel';

test.use({ javaScriptEnabled: false });

test('navigates between consent and subscription studies and returns to Work', async ({
  page,
  baseURL,
}) => {
  const workUrl = new URL('work/', baseURL).href;
  const consentUrl = new URL('work/consent-audit/', baseURL).href;
  const subscriptionUrl = new URL(
    'work/multi-channel-subscription-architecture/',
    baseURL,
  ).href;
  const main = page.getByRole('main');

  for (const listing of ['./', 'work/']) {
    await page.goto(listing);
    const card = main.getByRole('link', { name: consent });
    await expect(card).toHaveAttribute('href', new URL(consentUrl).pathname);
    await expect(card).toHaveAccessibleName(
      /6 legacy deletion paths.*Consolidated into one audited operation/,
    );
    await expect(card.getByText('6 legacy deletion paths')).toBeVisible();
  }
  await main.getByRole('link', { name: consent }).click();
  await expect(page).toHaveURL(consentUrl);
  await expect(
    main.getByRole('heading', { name: consent, level: 1 }),
  ).toBeVisible();

  const highlights = main.getByRole('list', { name: 'Impact highlights' });
  await expect(highlights.getByText('6 legacy deletion paths')).toBeVisible();
  await expect(
    highlights.getByText('Live consent audit coverage'),
  ).toBeVisible();

  await main
    .getByRole('link', { name: 'shared subscription architecture' })
    .click();
  await expect(page).toHaveURL(subscriptionUrl);
  await expect(
    main.getByRole('heading', { name: subscription, level: 1 }),
  ).toBeVisible();
  await expect(
    main.getByRole('heading', { name: 'Impact', level: 2 }),
  ).toBeVisible();

  await main.getByRole('link', { name: 'consent audit work' }).click();
  await expect(page).toHaveURL(consentUrl);
  await expect(
    main.getByRole('heading', { name: consent, level: 1 }),
  ).toBeVisible();

  await main.getByRole('link', { name: 'Back to work' }).click();
  await expect(page).toHaveURL(workUrl);
  await expect(
    main.getByRole('heading', { name: 'Work', level: 1 }),
  ).toBeVisible();
  await expect(main.getByRole('link', { name: subscription })).toBeVisible();
});

test('links all four homepage impact highlights to their supporting studies', async ({
  page,
  baseURL,
}) => {
  await page.goto('./');
  const impact = page.getByRole('region', { name: 'Engineering impact' });
  await expect(impact).toHaveCount(1);
  await expect(
    page.getByRole('heading', { name: 'Selected case studies' }),
  ).toHaveCount(0);
  const links = impact.getByRole('list').getByRole('link');
  await expect(links).toHaveCount(4);
  for (const [label, qualifier, slug] of [
    [
      '6 legacy deletion paths',
      'Consolidated into one audited operation.',
      'consent-audit',
    ],
    [
      '7 product areas',
      'Reached 18 production code call sites.',
      'shared-experimentation-infrastructure',
    ],
    [
      '3 channels',
      'Share one subscription layer and preserve consent semantics.',
      'multi-channel-subscription-architecture',
    ],
    [
      '100% of applicable users',
      'Rollout coverage for the assisted workflow.',
      'ai-assisted-data-intelligence',
    ],
  ]) {
    const link = links.filter({ hasText: label });
    const title = await link.getByRole('heading', { level: 3 }).innerText();
    await expect(link).toHaveAccessibleName(`${label} ${title} ${qualifier}`);
    await expect(link.locator('a, button')).toHaveCount(0);
    const url = new URL(`work/${slug}/`, baseURL);
    await expect(link).toHaveAttribute('href', url.pathname);
    await expect(
      impact.getByRole('listitem').filter({ hasText: label }),
    ).toContainText(qualifier);
    await link.focus();
    await expect(link).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(url.href);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    await expect(
      page.getByRole('list', { name: 'Impact highlights' }),
    ).toContainText(qualifier);
    await page.goBack();
  }
  const all = page.getByRole('link', { name: 'View all case studies' });
  await expect(all).toHaveCount(1);
  await impact.getByRole('link', { name: 'View all case studies' }).click();
  await expect(page).toHaveURL(new URL('work/', baseURL).href);
});
