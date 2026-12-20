// T034 / quickstart V4: header, desktop menus, mobile navigation, footer link rules, chat dialog (FR-001–FR-005, FR-010–FR-012).
import { expect, test } from '@playwright/test';

const PINK = 'rgb(255, 80, 126)';

test.describe('desktop header (1440)', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('theme: navy header on Home, white header on light pages', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('header')).toHaveCSS('background-color', 'rgb(4, 8, 40)');
    await expect(page.locator('header .nav-title').first()).toHaveCSS('color', 'rgb(255, 255, 255)');
    await page.goto('/performance-marketing-software/');
    await expect(page.locator('header')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    await expect(page.locator('header .nav-title').first()).toHaveCSS('color', 'rgb(0, 0, 0)');
  });

  test('Platform mega-menu opens on hover with 3 groups and 14 links; title turns pink', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Platform', exact: true });
    await trigger.hover();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(trigger).toHaveCSS('color', PINK);
    const panel = page.locator(`#${await trigger.getAttribute('aria-controls')}`);
    await expect(panel.getByText('Essential Suite')).toBeVisible();
    await expect(panel.getByText('Built for You')).toBeVisible();
    await expect(panel.getByText('Best in Class')).toBeVisible();
    await expect(panel.getByRole('link')).toHaveCount(14);
    await page.mouse.move(720, 880);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('Resources (9) and Why Trackier (7) dropdowns', async ({ page }) => {
    await page.goto('/');
    for (const [name, count] of [['Resources', 9], ['Why Trackier', 7]]) {
      const trigger = page.getByRole('button', { name });
      await trigger.hover();
      await expect(page.locator(`#${await trigger.getAttribute('aria-controls')}`).getByRole('link')).toHaveCount(count);
      await page.mouse.move(720, 880);
    }
  });

  test('keyboard: Enter opens, ArrowDown focuses first item, Escape closes and returns focus', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Resources' });
    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();
    await page.keyboard.press('ArrowDown');
    const panel = page.locator(`#${await trigger.getAttribute('aria-controls')}`);
    await expect(panel.getByRole('link', { name: /^Glossary/ })).toBeFocused();
  });

  test('click toggles; outside click closes', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Why Trackier' });
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await page.mouse.click(30, 600);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('hover then click keeps the menu open; a second click closes it', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Resources' });
    await trigger.hover();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('menu links follow the link contract (in-scope internal, trackier.com same tab, third-party new tab only where the reference does)', async ({ page }) => {
    await page.goto('/');
    const platform = page.getByRole('button', { name: 'Platform', exact: true });
    await platform.hover();
    const panel = page.locator(`#${await platform.getAttribute('aria-controls')}`);
    await expect(panel.getByRole('link', { name: /^Performance Marketing Software/ })).toHaveAttribute('href', '/performance-marketing-software/');
    const analytics = panel.getByRole('link', { name: /^Marketing Analytics/ });
    await expect(analytics).toHaveAttribute('href', 'https://trackier.com/marketing-analytics/');
    await expect(analytics).not.toHaveAttribute('target', '_blank');
    await page.mouse.move(720, 880);
    const resources = page.getByRole('button', { name: 'Resources' });
    await resources.hover();
    await expect(page.locator(`#${await resources.getAttribute('aria-controls')}`).getByRole('link', { name: /^Watchroom/ })).not.toHaveAttribute('target', '_blank');
  });

  test('header CTAs: Request Demo is internal, Free Trial opens trackier.com in the same tab', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('header').getByRole('link', { name: /^Request Demo/ })).toHaveAttribute('href', '/request-demo/');
    const trial = page.locator('header').getByRole('link', { name: /^Free Trial/ });
    await expect(trial).toHaveAttribute('href', 'https://trackier.com/free-trial');
    await expect(trial).not.toHaveAttribute('target', '_blank');
  });

  test('Request Demo hover matches the reference (green fill, navy text)', async ({ page, hasTouch }) => {
    // Touch devices have no hover (Tailwind v4 scopes hover: to @media (hover: hover)), as on the reference.
    test.skip(hasTouch, 'hover is a pointer-device state');
    await page.goto('/');
    const demo = page.locator('header').getByRole('link', { name: /^Request Demo/ });
    await demo.hover();
    await expect(demo).toHaveCSS('background-color', 'rgb(39, 219, 148)');
    await expect(demo).toHaveCSS('color', 'rgb(5, 10, 44)');
  });
});

test.describe('mobile navigation (375)', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('CTAs hidden; toggle opens 4 rows; Platform expands; Escape closes; no scroll lock', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('header').getByRole('link', { name: /^Request Demo/ })).toBeHidden();
    const toggle = page.getByRole('button', { name: 'Open menu' });
    const nav = page.locator(`#${await toggle.getAttribute('aria-controls')}`);
    await toggle.click();
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
    await expect(nav).toBeVisible();
    await expect(nav.locator(':scope > ul > li')).toHaveCount(4);
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden');
    await nav.getByRole('button', { name: 'Platform', exact: true }).click();
    await expect(nav.getByRole('link')).toHaveCount(15); // 14 Platform links + Pricing
    await page.keyboard.press('Escape');
    await expect(nav).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  });

  test('menu closes when resized past the 1024px breakpoint', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.setViewportSize({ width: 1280, height: 812 });
    await page.setViewportSize({ width: 375, height: 812 });
    await expect(page.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('footer and floating chat (1440)', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('footer: 5 columns, social + docs open in new tabs, internal links stay in tab, recreation notice present', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer.getByRole('heading', { level: 2 })).toHaveCount(5);
    await expect(footer.getByRole('link', { name: /^LinkedIn/ })).toHaveAttribute('target', '_blank');
    await expect(footer.getByRole('link', { name: /^Knowledge Base/ })).toHaveAttribute('target', '_blank');
    await expect(footer.getByRole('link', { name: /^Who We Are/ })).toHaveAttribute('href', '/about-us/');
    await expect(footer.getByText(/Unofficial recreation/)).toBeVisible();
  });

  test('chat button opens the contact dialog; Escape closes and returns focus', async ({ page }) => {
    await page.goto('/');
    const fab = page.getByRole('button', { name: 'Contact us' });
    await fab.click();
    const dialog = page.getByRole('dialog', { name: 'Contact Trackier' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(/We'd love to hear from you!/)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(fab).toBeFocused();
  });

  test('skip link is the first tab stop and moves focus to main', async ({ page, browserName }) => {
    // WebKit (Safari) does not move Tab focus to links unless the user enables "Press Tab to highlight each item".
    test.skip(browserName === 'webkit', 'Safari keyboard link navigation is a user setting');
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
  });
});
