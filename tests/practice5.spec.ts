import{test, expect} from '@playwright/test';
test('Handle Iframes and embedded content', async({page})=>{
    await page.goto('https:/the-internet.herokuapp.com/iframe');
    const myFrame=page.frameLocator('#mce_0_ifr');
    const editorBody=myFrame.locator('#tinymce');
    await editorBody.evaluate((element)=>
    element.setAttribute('contenteditable', 'true'));
    await editorBody.clear();
    await editorBody.fill('Mastering iframes makes complete UI automation a breeze!');
    await expect(editorBody).toContainText('complete UI automation');
    await page.locator('button[title="Align center"]').click({force: true});
});