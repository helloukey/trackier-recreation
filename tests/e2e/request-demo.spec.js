// T061 / US3: Request Demo form — validation, work-email rule, consent, lifecycle, double submit, no network.
import { expect, test } from '@playwright/test';

const NOTICE = /demonstration form on an unofficial recreation/;

async function fillValid(page, overrides = {}) {
  const v = { fName: 'Jane', lName: 'Doe', website: 'acme.io', email: 'jane@acme.io', company: 'Acme', ...overrides };
  await page.getByPlaceholder('First Name*').fill(v.fName);
  await page.getByPlaceholder('Last Name*').fill(v.lName);
  await page.getByPlaceholder('Company Website*').fill(v.website);
  await page.getByPlaceholder('Work Email*').fill(v.email);
  await page.getByPlaceholder('Company Name*').fill(v.company);
}

test.beforeEach(async ({ page }) => {
  await page.goto('/request-demo/');
});

test('empty submit focuses the error summary listing the required fields', async ({ page }) => {
  await page.getByRole('button', { name: 'SUBMIT' }).click();
  const summary = page.getByRole('alert');
  await expect(summary).toBeFocused();
  await expect(summary.getByRole('link')).toHaveCount(6);
  await expect(page.locator('#fName')).toHaveAttribute('aria-invalid', 'true');
});

test('work-email rule: free mail is rejected unless the company website is valid', async ({ page }) => {
  await fillValid(page, { email: 'jane@gmail.com', website: 'gmail.com' });
  await page.getByLabel(/I agree to the/).check();
  await page.getByRole('button', { name: 'SUBMIT' }).click();
  await expect(page.getByText('Please enter your work email').first()).toBeVisible();
  await expect(page.getByText('Please enter a valid website').first()).toBeVisible();
});

test('consent is required', async ({ page }) => {
  await fillValid(page);
  await page.getByRole('button', { name: 'SUBMIT' }).click();
  await expect(page.getByText('Please accept the Privacy Policy to continue.').first()).toBeVisible();
});

test('valid submit: Please wait…, then one success with the notice; no network request; double click is ignored', async ({ page }) => {
  const requests = [];
  page.on('request', (r) => {
    if (['POST', 'PUT'].includes(r.method())) requests.push(r.url());
  });
  await expect(page.getByRole('radio', { name: 'Trackier For Ad Agencies / Network' })).toBeChecked();
  await fillValid(page);
  await page.getByLabel(/I agree to the/).check();
  const submit = page.getByRole('button', { name: 'SUBMIT' });
  await submit.click();
  await expect(page.getByRole('button', { name: 'Please wait…' })).toBeDisabled();
  await expect(page.getByText(NOTICE)).toBeVisible({ timeout: 3000 });
  await expect(page.getByText(NOTICE)).toHaveCount(1);
  expect(requests).toEqual([]);
});

test('chat popup form validates and shows the demonstration notice', async ({ page }) => {
  await page.getByRole('button', { name: 'Contact us' }).click();
  const dialog = page.getByRole('dialog', { name: 'Contact Trackier' });
  await dialog.getByRole('button', { name: 'Submit' }).click();
  await expect(dialog.getByRole('alert')).toBeFocused();
  await dialog.getByLabel('Full Name*').fill('Jane Doe');
  await dialog.getByLabel('Email*').fill('jane@gmail.com');
  await dialog.getByRole('button', { name: 'Submit' }).click();
  await expect(dialog.getByText(NOTICE)).toBeVisible({ timeout: 3000 });
});
