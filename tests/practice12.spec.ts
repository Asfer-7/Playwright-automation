import { test, expect } from '@playwright/test';
import { LoginPage } from './practice12.1';
test('Log in using the Page Object Model', async ({ page }) => {
 const loginPage = new LoginPage(page);
 await loginPage.navigate();
 await loginPage.executeLogin('standard_user', 'secret_sauce');
 await expect(page.locator('.title')).toHaveText('Products');
});