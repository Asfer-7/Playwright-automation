import { test, expect } from '@playwright/test';
test('Handle Hovers and JavaScript Alerts', async ({ page }) => {
 await page.goto('https://the-internet.herokuapp.com/hovers');
 const firstAvatar = page.locator('.figure').first();
 await firstAvatar.hover();
 await expect(page.getByText('name: user1')).toBeVisible();
 await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
 page.on('dialog', dialog => dialog.accept());
 await page.getByRole('button', { name: 'Click for JS Alert' }).click();
 await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
});