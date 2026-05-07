import { test, expect } from '@playwright/test';
test('Advanced UI: Drag & Drop and Keyboard Simulation', async ({ page }) => {
 await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
 const sourceBox = page.locator('#column-a');
 const targetBox = page.locator('#column-b');
 await sourceBox.dragTo(targetBox);
 await expect(sourceBox.locator('header')).toHaveText('B');
 await expect(targetBox.locator('header')).toHaveText('A');
 await page.goto('https://the-internet.herokuapp.com/key_presses');
 const inputField = page.locator('#target');
 await inputField.click();
 await page.keyboard.press('Shift');
 await expect(page.locator('#result')).toHaveText('You entered: SHIFT');
 await page.keyboard.type('Test');
 await page.keyboard.press('Control+A');
 await page.keyboard.press('Backspace');
 await expect(page.locator('#result')).toHaveText('You entered: BACK_SPACE');
});