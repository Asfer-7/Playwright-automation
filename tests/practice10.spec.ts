import { test, expect } from '@playwright/test';
test.describe.serial('Authentication State Management', () => {
 test('Step 1: Log in and save the session data', async ({ page }) => {
   await page.goto('https://www.saucedemo.com/');
   await page.locator('[data-test="username"]').fill('standard_user');
   await page.locator('[data-test="password"]').fill('secret_sauce');
   await page.locator('[data-test="login-button"]').click();
   await expect(page.locator('.title')).toHaveText('Products');
   await page.context().storageState({ path: 'auth.json' });
 });
 test('Step 2: Inject saved state and bypass login', async ({ browser }) => {
   const context = await browser.newContext({ storageState: 'auth.json' });
   const page = await context.newPage();
   await page.goto('https://www.saucedemo.com/inventory.html');
   await expect(page.locator('.title')).toHaveText('Products');
 });
});