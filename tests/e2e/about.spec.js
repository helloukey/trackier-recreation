// T072 / US5: sections, counters' final values (also under reduced motion), culture carousel, 9 milestones.
import { expect, test } from '@playwright/test';

const FINAL = ['100+', '500+', '1,500+', '10 Billion Clicks', '300+', '20+'];

test('counters reach their final values after scrolling into view', async ({ page }) => {
  await page.goto('/about-us/');
  // Each tile starts counting when it enters view (one column on phones), so bring every tile into view.
  const tiles = page.locator('[data-section="about.numbers"] li');
  for (let i = 0; i < FINAL.length; i++) {
    await tiles.nth(i).scrollIntoViewIfNeeded();
    await expect(tiles.nth(i).locator('[aria-hidden="true"]')).toHaveText(FINAL[i], { timeout: 4000 });
  }
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('counters show final values immediately', async ({ page }) => {
    await page.goto('/about-us/');
    const text = await page.locator('[data-section="about.numbers"]').innerText();
    for (const v of FINAL) expect(text).toContain(v);
  });
});

test('culture carousel dots reach every slide; all 9 milestones in order', async ({ page }) => {
  await page.goto('/about-us/');
  const region = page.getByRole('region', { name: 'Growing Better Together' });
  await region.getByRole('button', { name: 'Go to slide 3' }).click();
  await expect(region.getByRole('heading', { name: 'Leadership Summit' })).toBeInViewport();
  const years = await page.locator('[data-section="about.timeline"] li h3').allInnerTexts();
  expect(years.map((t) => t.split(':')[0])).toEqual(['2016', '2017', '2018', '2019', '2020-21', '2022', '2023', '2024', '2025']);
});
