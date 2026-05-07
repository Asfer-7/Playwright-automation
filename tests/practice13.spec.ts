import { test, expect } from '@playwright/test';
const loginScenarios = [
 { username: 'tomsmith', password: 'SuperSecretPassword!', expectedText: 'You logged into a secure area!' },
 { username: 'baduser', password: 'badpassword', expectedText: 'Your username is invalid!' },
 { username: 'tomsmith', password: 'wrongpassword', expectedText: 'Your password is invalid!' }
];
for (const data of loginScenarios) {
 test(`Authenticate with username: ${data.username} and password: ${data.password}`, async ({ page }) => {
   await page.goto('https://the-internet.herokuapp.com/login');
   await page.locator('#username').fill(data.username);
   await page.locator('#password').fill(data.password);
   await page.locator('button[type="submit"]').click();
   await expect(page.locator('#flash')).toContainText(data.expectedText);
 });
}