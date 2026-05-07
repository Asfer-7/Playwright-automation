import { test, expect } from '@playwright/test';
test('Handle Drag and Drop with built-in and manual mouse actions', async ({ page }) => {
 await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
 const boxA = page.locator('#column-a');
 const boxB = page.locator('#column-b');
 await expect(boxA).toHaveText('A');
 await expect(boxB).toHaveText('B');
 await boxA.dragTo(boxB);
 await expect(boxA).toHaveText('B');
 await expect(boxB).toHaveText('A');
 await boxB.hover();
 await page.mouse.down();
 await boxA.hover();
 await page.mouse.up();
 await expect(boxA).toHaveText('A');
 await expect(boxB).toHaveText('B');
});