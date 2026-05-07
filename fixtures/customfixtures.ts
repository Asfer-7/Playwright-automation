import { test as base } from '@playwright/test';
import { LoginPage }     from '../tests/Pages/Loginpage';
import { DashboardPage } from '../tests/Pages/Dashboardpage';
type MyFixtures = {
 loginPage: LoginPage;
 dashboardPage: DashboardPage;
};
export const test = base.extend<MyFixtures>({
 loginPage: async ({ page }, use) => {
   const loginPage = new LoginPage(page);
   await loginPage.goto();
   await use(loginPage);
 },
 dashboardPage: async ({ page }, use) => {
   const dashboardPage = new DashboardPage(page);
   await use(dashboardPage);
 },
});
export { expect } from '@playwright/test';