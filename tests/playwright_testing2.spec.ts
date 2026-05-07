import {test, expect} from'@playwright/test';
test('Handle Dropdowns and checkboxes', async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button',{name: 'Login'}).click();
    const dropdown= page.locator('.product_sort_container');
    await dropdown.selectOption({label:'Price (low to high)'});

    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    const firstCheckbox=page.locator('input[type="checkbox"]').first();
    await firstCheckbox.check();
    await expect(firstCheckbox).toBeChecked();
});
