const { test, expect } = require('@playwright/test');

test('home screen renders the UTC+8 clock and simulator-only notice', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/DX-BAIT 3\.0/);
  await expect(page.locator('#clock')).not.toHaveText('--:--:--');
  await expect(page.locator('.notice')).toContainText('SIMULATION ONLY');
  await expect(page.locator('.notice')).toContainText('does not connect to a UV-32');
});

test('spectrum and waterfall render and can be paused', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-page="spectrum"]').click();
  await expect(page.locator('#spectrumPlot')).toBeVisible();
  await expect(page.locator('#waterfallCanvas')).toBeVisible();
  await expect(page.locator('#peakLevel')).not.toHaveText('— dB');
  await page.locator('#pauseWater').click();
  await expect(page.locator('#waterfallState')).toContainText('PAUSED');
});

test('APRS and Sky View stay together and demo feed can pause', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-page="aprs"]').click();
  await expect(page.locator('#page-aprs .aprs')).toBeVisible();
  await expect(page.locator('#page-aprs .sky')).toBeVisible();
  await expect(page.locator('#demoPacketId')).toBeVisible();
  await expect(page.locator('#demoPacketMeta')).toContainText('FICTIONAL');
  await page.locator('#aprsDemoToggle').click();
  await expect(page.locator('#aprsDemoState')).toContainText('PAUSED');
  const packet = await page.locator('#demoPacketId').textContent();
  await page.waitForTimeout(2600);
  await expect(page.locator('#demoPacketId')).toHaveText(packet);
});

for (const name of ['Pac-Man', 'Tetris', 'Snake', 'Flappy Bird', 'Breakout']) {
  test(name + ' launches as a playable local game', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-page="apps"]').click();
    await page.locator('[data-game="' + name + '"]').click();
    await expect(page.locator('#arcadeCanvas')).toBeVisible();
    await expect(page.locator('#arcadeStatus')).toContainText('RUNNING');
    await expect(page.locator('#arcadeBack')).toBeVisible();
    await page.locator('#arcadeBack').click();
    await expect(page.locator('#gamePreview')).toContainText('Select one of the five games');
  });
}

test('mobile spectrum layout stays within the viewport', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile viewport project only');
  await page.setViewportSize({ width: 393, height: 852 });
  await page.goto('/');
  await page.locator('[data-page="spectrum"]').click();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    page: document.documentElement.scrollWidth,
    plot: document.querySelector('#spectrumPlot').getBoundingClientRect().width,
    waterfall: document.querySelector('#waterfallCanvas').getBoundingClientRect().width
  }));
  expect(dimensions.page).toBeLessThanOrEqual(dimensions.viewport + 1);
  expect(dimensions.plot).toBeGreaterThan(250);
  expect(dimensions.waterfall).toBeGreaterThan(250);
});
