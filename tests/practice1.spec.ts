import {test, expect} from '@playwright/test';
test('Add item to cart using uesr-facing locators', async ({page})=>{await page.goto('https://saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

     await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Swag Labs')).toBeVisible();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});