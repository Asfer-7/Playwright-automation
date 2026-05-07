import { test, expect } from '@playwright/test';
test('Mock an API response to inject custom UI data', async ({ page }) => {
 await page.route('*/**/api/v1/fruits', async route => {
   const fakeData = [
     { name: 'QA Automation Berry', id: 1 },
     { name: 'Playwright Melon', id: 2 }
   ];
   await route.fulfill({
     contentType: 'application/json',
     body: JSON.stringify(fakeData)
   });
 });
 await page.goto('https://demo.playwright.dev/api-mocking');
 await expect(page.getByText('QA Automation Berry')).toBeVisible();
 await expect(page.getByText('Playwright Melon')).toBeVisible();
});