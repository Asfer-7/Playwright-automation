import { test, expect } from '@playwright/test';
import { LoginPage } from '../tests/Pages/Loginpage';
test.describe('Retry and Timeout Practice', () => {
 test('Login with custom timeout of 10 seconds', async ({ page }) => {
   test.setTimeout(10000); 
   const loginPage = new LoginPage(page);
   await loginPage.goto();
   await loginPage.login('student', 'Password123');
   await expect(page.locator('h1')).toBeVisible();
 });
 test('Slow test — extended timeout automatically', async ({ page }) => {
   test.slow();
   const loginPage = new LoginPage(page);
   await loginPage.goto();
   await loginPage.login('student', 'Password123');
   await expect(page.locator('h1')).toContainText('Logged In Successfully');
 });
 test('Skip test on certain condition', async ({ page }) => {
   const isCI = process.env.CI === 'true';
   test.skip(isCI, 'Skipping this test when running on CI');
   const loginPage = new LoginPage(page);
   await loginPage.goto();
   await expect(page.locator('#username')).toBeVisible();
 });
 test('@smoke Login retry test', async ({ page }) => {
   const loginPage = new LoginPage(page);
   await loginPage.goto();
   await loginPage.login('student', 'Password123');
   await page.locator('h1').waitFor({ timeout: 5000 });
   await expect(page.locator('h1')).toContainText('Logged In Successfully');
 });
});