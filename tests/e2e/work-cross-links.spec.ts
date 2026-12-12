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
