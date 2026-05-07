import { test, expect } from '@playwright/test';
test('Visual Regression Testing - Catching UI changes', async ({ page }) => {
 await page.goto('https://www.saucedemo.com/');
 await expect(page).toHaveScreenshot('login-page-baseline.png');
 const loginBox = page.locator('.login-box');
 await expect(loginBox).toHaveScreenshot('login-container-baseline.png');
});