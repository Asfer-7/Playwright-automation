import { test, expect } from '@playwright/test';
test('Handle File Uploads and Downloads', async ({ page }) => {
 await page.goto('https://the-internet.herokuapp.com/upload');
 await page.locator('#file-upload').setInputFiles('practice3.spec.ts');
 await page.locator('#file-submit').click();
 await expect(page.locator('#uploaded-files')).toContainText('practice3.spec.ts');
 await page.goto('https://the-internet.herokuapp.com/download');
 const downloadPromise = page.waitForEvent('download');
 await page.locator('.example a').first().click();
 const download = await downloadPromise;
 await download.saveAs('downloads/' + download.suggestedFilename());
});