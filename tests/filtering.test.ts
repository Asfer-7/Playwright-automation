import { test, expect } from '@playwright/test';
import { LoginPage }     from '../tests/Pages/Loginpage';
import { DashboardPage } from '../tests/Pages/Dashboardpage';
test.describe('Login Tests - Filtering Practice', () => {
 test('@smoke Valid login works', async ({ page }) => {
   const loginPage     = new LoginPage(page);
   const dashboardPage = new DashboardPage(page);
   await loginPage.goto();
   await loginPage.login('student', 'Password123');
   const heading = await dashboardPage.getHeadingText();
   expect(heading).toContain('Logged In Successfully');
 });
 test('@smoke Login page loads correctly', async ({ page }) => {
   const loginPage = new LoginPage(page);
   await loginPage.goto();
   await expect(page.locator('#username')).toBeVisible();
   await expect(page.locator('#password')).toBeVisible();
   await expect(page.locator('#submit')).toBeVisible();
 });
 test('@regression Invalid username shows error', async ({ page }) => {
   const loginPage = new LoginPage(page);
   await loginPage.goto();
   await loginPage.login('wrongUser', 'Password123');
   const error = await loginPage.getErrorMessage();
   expect(error).toContain('Your username is invalid!');
 });
 test('@regression Invalid password shows error', async ({ page }) => {
   const loginPage = new LoginPage(page);
   await loginPage.goto();
   await loginPage.login('student', 'wrongPassword');
   const error = await loginPage.getErrorMessage();
   expect(error).toContain('Your password is invalid!');
 });
 test.skip('@regression Empty credentials test - under maintenance', async ({ page }) => {
   const loginPage = new LoginPage(page);
   await loginPage.goto();
   await loginPage.login('', '');
   const error = await loginPage.getErrorMessage();
   expect(error).toContain('Your username is invalid!');
 });
 test.fixme('@regression Logout test - fixme example', async ({ page }) => {
   const loginPage     = new LoginPage(page);
   const dashboardPage = new DashboardPage(page);
   await loginPage.goto();
   await loginPage.login('student', 'Password123');
   await dashboardPage.logout();
   await expect(page).toHaveURL(/Test Login | Practice Test Automation/);
 });
});
test.describe('Page Title Tests', () => {
 test('@smoke Correct page title', async ({ page }) => {
   const loginPage = new LoginPage(page);
   await loginPage.goto();
   await expect(page).toHaveTitle(/Test Login | Practice Test Automation/);
 });
});