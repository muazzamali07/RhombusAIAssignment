import { test, expect } from '@playwright/test';

test('AI pipeline happy path', async ({ page }) => {
  await page.goto('https://rhombusai.com');
  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.fill('input[type=email]', process.env.RHOMBUS_EMAIL!);
  await page.fill('input[type=password]', process.env.RHOMBUS_PASSWORD!);
  await page.click('button[type=submit]');

  await page.setInputFiles('input[type=file]', 'sample-data/messy_input.csv');
  await page.getByRole('button', { name: 'Run Pipeline' }).click();

  await page.waitForSelector('text=Complete', { timeout: 120000 });
  await expect(page.locator('table')).toBeVisible();
});