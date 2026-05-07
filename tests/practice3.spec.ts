import {test,expect} from'@playwright/test';
test('Handle Web Tables and Scoped Locators',async({page})=>
{
       await page.goto('https://the-internet.herokuapp.com/tables');
        const targetRow=page.locator('table#table2 tbody tr').filter({hasText: 'Doe'});
        await expect(targetRow.locator('.dues')).toHaveText('$100.00');
        await targetRow.getByText('edit').click();
        await expect(page).toHaveURL(/#edit/);
});