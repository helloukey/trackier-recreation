// T066 / US4: quote wizard gating, Back keeps answers, step 2 validation, success + notice, no prices (FR-017).
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/pricing/');
});

test('step 1 gating with inline errors, then Back keeps the answers', async ({ page }) => {
  await page.getByRole('button', { name: 'Get My Quote' }).click();
  await expect(page.getByRole('alert')).toBeFocused();
  await expect(page.getByText('This field is required.').first()).toBeVisible();
  await page.getByText('Yes', { exact: true }).click();
  await page.locator('#goals').click();
  await page.getByLabel('Reduce CPA/CAC').check();
  await page.keyboard.press('Escape');
  await expect(page.locator('#goals')).toBeFocused();
  await expect(page.locator('#goals')).toHaveText(/Reduce CPA\/CAC/);
  await page.getByPlaceholder('Enter your current solution').fill('Spreadsheets');
  await page.getByRole('button', { name: 'Get My Quote' }).click();
  await expect(page.getByPlaceholder('John')).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page.getByRole('radio', { name: 'Yes' })).toBeChecked();
  await expect(page.locator('#goals')).toHaveText(/Reduce CPA\/CAC/);
  await expect(page.getByPlaceholder('Enter your current solution')).toHaveValue('Spreadsheets');
});

test('step 2 validation, then success with the notice', async ({ page }) => {
  await page.getByText('No', { exact: true }).click();
  await page.locator('#goals').click();
  await page.getByLabel('Increase Conversions/ROAS').check();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Get My Quote' }).click();
  await page.getByRole('button', { name: 'Request Custom Quote' }).click();
  await expect(page.getByRole('alert')).toBeFocused();
  await page.getByPlaceholder('John').fill('Jane');
  await page.getByPlaceholder('Doe').fill('Doe');
  await page.getByPlaceholder('Company', { exact: true }).fill('Acme');
  await page.getByPlaceholder('name@company.com').fill('jane@gmail.com');
  await page.getByRole('button', { name: 'Request Custom Quote' }).click();
  await expect(page.getByText('Please enter your work email').first()).toBeVisible();
  await page.getByPlaceholder('name@company.com').fill('jane@acme.io');
  await page.getByRole('button', { name: 'Request Custom Quote' }).click();
  await expect(page.getByText('Please wait...')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Request Received, Thanks!' })).toBeVisible({ timeout: 3000 });
  await expect(page.getByText(/demonstration form on an unofficial recreation/)).toBeVisible();
});

test('the page shows no prices (FR-017)', async ({ page }) => {
  const text = await page.locator('main').innerText();
  for (const s of ['$', '₹', '€', '/month', 'per month']) expect(text).not.toContain(s);
});
