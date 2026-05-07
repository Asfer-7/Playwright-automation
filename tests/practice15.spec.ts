import { test, expect, Page } from '@playwright/test';
import { LoginPage }           from '../tests/Pages/Loginpage';
import { DashboardPage }       from '../tests/Pages/Dashboardpage';

test.describe('Login Page Tests', () => {
 let loginPage: LoginPage;
 let dashboardPage: DashboardPage;

 test.beforeEach(async ({ page }: { page: Page }) => {
   loginPage     = new LoginPage(page);
   dashboardPage = new DashboardPage(page);
   await loginPage.goto();
 });

 test.afterEach(async ({ page }: { page: Page }) => {
   await page.close();
 });

 // TEST 1: Valid login

 test('Should login successfully with valid credentials', async ({ page }) => {
   await loginPage.login('student', 'Password123');
   const heading = await dashboardPage.getHeadingText();
   expect(heading).toContain('Logged In Successfully');
   expect(page.url()).toContain('logged-in-successfully');
   await expect(page.locator('.wp-block-button__link')).toBeVisible();
 });

 // TEST 2: Wrong username

 test('Should show error for invalid username', async ({page}) => {
   await loginPage.login('wrongUser', 'Password123');
   const error = await loginPage.getErrorMessage();
   expect(error).toContain('Your username is invalid!');
   await expect(page.locator('#error')).toBeVisible();
 });

 // TEST 3: Wrong password

 test('Should show error for invalid password', async ({ page }) => {
   await loginPage.login('student', 'wrongPassword');
   const error = await loginPage.getErrorMessage();
   expect(error).toContain('Your password is invalid!');
 });

 // TEST 4: Page title check

 test('Should have correct page title', async ({ page }) => {
   await expect(page).toHaveTitle(/Test Login | Practice Test Automation/);
 });

 // TEST 5: Input fields visible

 test('Should display username and password fields', async ({ page }) => {
   await expect(page.locator('#username')).toBeVisible();
   await expect(page.locator('#password')).toBeVisible();
   await expect(page.locator('#submit')).toBeVisible();
 });
});