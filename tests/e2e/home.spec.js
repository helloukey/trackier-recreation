// T044 / US1: homepage sections in order, feature tabs (keyboard) and mobile accordion, FAQ, video dialog, links.
import { expect, test } from '@playwright/test';

const ORDER = ['home.hero', 'home.logos', 'home.industries', 'home.features', 'home.ai', 'home.accolades', 'home.cta', 'home.faq'];

test.describe('desktop (1440)', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('sections render in reference order', async ({ page }) => {
    await page.goto('/');
    expect(await page.locator('main [data-section]').evaluateAll((els) => els.map((e) => e.dataset.section))).toEqual(ORDER);
  });

  test('feature tabs: click and arrow keys switch panels', async ({ page }) => {
    await page.goto('/');
    const tabs = page.locator('[data-section="home.features"] [role="tab"]');
    await expect(tabs).toHaveCount(5);
    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel').getByText('Real-Time Tracking:')).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await expect(tabs.nth(2)).toBeFocused();
    await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
  });

  test('FAQ: first item open; others toggle', async ({ page }) => {
    await page.goto('/');
    const faq = page.locator('[data-section="home.faq"]');
    const triggers = faq.getByRole('button');
    await expect(triggers.first()).toHaveAttribute('aria-expanded', 'true');
    await triggers.nth(2).click();
    await expect(triggers.nth(2)).toHaveAttribute('aria-expanded', 'true');
    await expect(faq.getByText(/sophisticated attribution model/)).toBeVisible();
  });

  test('Explore the Platform opens the video dialog; Escape closes and returns focus', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Explore the Platform' });
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'Trackier interactive product demo' });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('iframe[src*="player.vimeo.com/video/1163162254"]')).toHaveCount(1);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('CTAs and Learn More links follow the link contract', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-section="home.hero"]').getByRole('link', { name: 'Book a Demo' })).toHaveAttribute('href', '/request-demo/');
    const learnMore = page.locator('[data-section="home.industries"]').getByRole('link', { name: /Learn More/ });
    await expect(learnMore).toHaveCount(6);
    await expect(learnMore.first()).toHaveAttribute('href', 'https://trackier.com/ecommerce/');
    await expect(learnMore.first()).not.toHaveAttribute('target', '_blank');
  });
});

test.describe('mobile (375)', () => {
  test.use({ viewport: { width: 375, height: 812 } });
  test('features become an accordion with the first item open', async ({ page }) => {
    await page.goto('/');
    const section = page.locator('[data-section="home.features"]');
    await expect(section.getByRole('tab')).toHaveCount(0);
    const triggers = section.getByRole('button');
    await expect(triggers).toHaveCount(5);
    await expect(triggers.first()).toHaveAttribute('aria-expanded', 'true');
    await triggers.nth(4).click();
    await expect(section.getByText('Protect Your Budget:')).toBeVisible();
  });
});
