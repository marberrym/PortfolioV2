import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('serves the Blog index and RSS without exposing unknown article routes', async ({
  page,
  request,
}) => {
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/blog/');
    await expect(
      page.getByRole('heading', { name: 'Blog', level: 1 }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Subscribe via RSS' }),
    ).toHaveAttribute('href', '/rss.xml');
    expect(
      await page.locator('body').evaluate((body) => body.scrollWidth),
    ).toBe(width);
  }
  const feed = await request.get('/rss.xml');
  expect(feed.ok()).toBe(true);
  expect(await feed.text()).toContain(
    '<link>https://matthew-marberry.com/blog/</link>',
  );
  const sitemap = await request.get('/sitemap.xml');
  expect(await sitemap.text()).toContain(
    '<loc>https://matthew-marberry.com/blog/</loc>',
  );
  expect((await request.get('/blog/unpublished-audit-entry/')).status()).toBe(
    404,
  );
});

test('opens the article when clicking the summary inside its Blog card', async ({
  page,
}) => {
  await page.goto('/blog/');
  const card = page.getByRole('main').getByRole('link', {
    name: /Building Portfolio V2: Engineering My Professional Identity/,
  });
  await expect(card.locator('svg[aria-hidden="true"]')).toBeVisible();
  await expect(card).toHaveCSS('text-decoration-line', 'none');
  await card.getByText(/How rebuilding my portfolio/).click();
  await expect(page).toHaveURL(/\/blog\/building-portfolio-v2\/$/);
});

test('compares both sets of images with a keyboard and pointer', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: true,
    viewport: { width: 375, height: 820 },
  });
  try {
    const page = await context.newPage();
    await page.goto('/blog/building-portfolio-v2/');
    const comparisons = page.getByRole('slider', {
      name: /^Compare the original/,
    });
    await expect(comparisons).toHaveCount(2);
    for (const slider of await comparisons.all()) {
      await expect(slider).toHaveValue('50');
      await slider.focus();
      await page.keyboard.press('Home');
      await expect(slider).toHaveValue('0');
      await expect(slider).toHaveAttribute('aria-valuetext', 'Original only');
      await page.keyboard.press('End');
      await expect(slider).toHaveValue('100');
      await expect(slider).toHaveAttribute(
        'aria-valuetext',
        'Portfolio V2 only',
      );
    }
    const slider = comparisons.first();
    await slider.scrollIntoViewIfNeeded();
    const bounds = await slider.boundingBox();
    if (!bounds) throw new Error('Comparison slider is missing');
    await page.mouse.move(
      bounds.x + bounds.width * 0.98,
      bounds.y + bounds.height / 2,
    );
    await page.mouse.down();
    await page.mouse.move(
      bounds.x + bounds.width * 0.25,
      bounds.y + bounds.height / 2,
      { steps: 5 },
    );
    await page.mouse.up();
    const value = Number(await slider.inputValue());
    expect(value).toBeGreaterThan(15);
    expect(value).toBeLessThan(35);
    expect(
      await page.locator('body').evaluate((body) => body.scrollWidth),
    ).toBe(375);
  } finally {
    await context.close();
  }
});

test('keeps the comparison images available without JavaScript', async ({
  page,
}) => {
  await page.goto('/blog/building-portfolio-v2/');
  await expect(page.getByRole('slider')).toHaveCount(0);
  for (const name of [
    /Original portfolio homepage/,
    /Portfolio V2 homepage/,
    /Original teal mountain/,
    /Portfolio V2’s obsidian/,
  ]) {
    await expect(page.getByRole('img', { name })).toBeVisible();
  }
});

test.describe('touch comparison controls', () => {
  test.use({
    javaScriptEnabled: true,
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });

  test('responds to horizontal drags while preserving vertical scrolling', async ({
    browserName,
    page,
    context,
  }) => {
    test.skip(
      browserName !== 'chromium',
      'Touch gestures use the Chromium DevTools protocol.',
    );
    await page.goto('/blog/building-portfolio-v2/');
    const slider = page.getByRole('slider', {
      name: /Compare the original homepage/,
    });
    await slider.scrollIntoViewIfNeeded();
    const bounds = await slider.boundingBox();
    if (!bounds) throw new Error('Comparison slider is missing');
    const x = bounds.x + bounds.width / 2;
    const y = bounds.y + bounds.height / 2;
    const input = await context.newCDPSession(page);

    await input.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x, y }],
    });
    await input.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: bounds.x + bounds.width * 0.8, y }],
    });
    await input.send('Input.dispatchTouchEvent', {
      type: 'touchEnd',
      touchPoints: [],
    });
    await expect
      .poll(async () => Number(await slider.inputValue()))
      .toBeGreaterThanOrEqual(78);

    const initialScroll = await page.evaluate(() => window.scrollY);
    const initialValue = await slider.inputValue();
    await input.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x, y }],
    });
    await input.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x, y: y - 70 }],
    });
    await input.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x, y: y - 110 }],
    });
    await input.send('Input.dispatchTouchEvent', {
      type: 'touchEnd',
      touchPoints: [],
    });
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(initialScroll);
    await expect(slider).toHaveValue(initialValue);
  });
});
