import { test, expect } from '@playwright/test';
test.describe('Test Hooks and Soft Assertions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
  });
  test('Verify inventory page loaded successfully', async ({ page }) => {
    await expect(page.locator('.title')).toHaveText('Products');
  });
  test('Check multiple UI elements with soft assertions', async ({ page }) => {
    await expect.soft(page.locator('.title')).toHaveText('Products'); 
    await expect.soft(page.locator('.shopping_cart_link')).toBeVisible();
    await expect.soft(page.locator('.footer_copy')).toContainText('Sauce Labs'); 
  });

});
