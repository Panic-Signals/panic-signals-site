import { expect, test } from '@playwright/test';

test('manual contents lists every chapter in order', async ({ page }) => {
  await page.goto('/software/deckard/manual');
  const items = page.locator('.contents li');
  await expect(items.first()).toContainText('Using this manual');
  await expect(items).toHaveCount(19);
  await expect(items.nth(5)).toContainText('The Maschine JAM');
  await expect(items.nth(6)).toContainText('The Maschine Mikro MK3');
  await expect(items.nth(7)).toContainText('Modulation');
  await expect(items.nth(9)).toContainText('Multi-output plug-ins');
  await expect(items.nth(11)).toContainText("DECKARD's own effects");
  await expect(items.nth(12)).toContainText('Controlling modular synths');
  await expect(items.nth(14)).toContainText('Sampler Preview');
  await expect(items.nth(15)).toContainText('Scrolling sampler');
  await expect(items.nth(16)).toContainText('The tablet view');
  await expect(items.nth(17)).toContainText('DECKARD on the Maschine+');
  await expect(items.nth(18)).toContainText('Native Instruments and Kontakt on Linux');
});

test('the Mikro guide opens from setup and fits a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/software/deckard/manual/getting-started');
  await page.locator('.manual-body').getByRole('link', { name: 'The Maschine Mikro MK3' }).click();
  await expect(page).toHaveURL(/maschine-mikro-mk3/);
  await expect(page.locator('h1')).toContainText('7.');
  await expect(page.locator('.pager a[rel="prev"]')).toContainText('The Maschine JAM');
  await expect(page.locator('.pager a[rel="next"]')).toContainText('Modulation');
  await expect(page.getByRole('heading', { name: 'Slicing a loop by ear' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test('a chapter marks itself in the sidebar and numbers its sections', async ({ page }) => {
  await page.goto('/software/deckard/manual/modulation');
  await expect(page.locator('h1')).toContainText('8.');
  await expect(page.locator('.manual-nav a[aria-current="page"]')).toContainText('Modulation');
  await expect(page.locator('.manual-body')).toHaveAttribute('style', /counter-reset: chapter 8/);
  await expect(page.locator('.manual-toc')).toContainText('8.1');
});

test('chapters link to the previous and next chapter', async ({ page }) => {
  await page.goto('/software/deckard/manual/maschine-mk3');
  await expect(page.locator('.pager a[rel="prev"]')).toContainText('Differences from Maschine');
  await page.locator('.pager a[rel="next"]').click();
  await expect(page).toHaveURL(/launchpad-pro-mk3/);
});

test('diagrams and screenshots load', async ({ page }) => {
  for (const path of ['/software/deckard/manual/maschine-mikro-mk3', '/software/deckard/manual/maschine-mk3', '/software/deckard/manual/multi-output-plug-ins', '/software/deckard/manual/modular-synths', '/software/deckard/manual/maschine-plus']) {
    await page.goto(path);
    const imgs = page.locator('.manual-body figure img');
    const n = await imgs.count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      const img = imgs.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
    }
  }
});

test('on a phone the chapter list folds into a menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/software/deckard/manual/launchpad-pro-mk3');
  await expect(page.locator('.manual-nav')).toBeHidden();
  await page.locator('.manual-nav-mobile summary').click();
  await expect(page.locator('.manual-nav-mobile a[aria-current="page"]')).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test('the Maschine comparison table splits its columns evenly', async ({ page }) => {
  await page.goto('/software/deckard/manual/differences-from-maschine');
  const widths = await page
    .locator('.split table tr:first-child th')
    .evaluateAll((ths) => ths.map((th) => th.getBoundingClientRect().width));
  expect(widths).toHaveLength(2);
  expect(Math.abs(widths[0] - widths[1])).toBeLessThan(2);
});
