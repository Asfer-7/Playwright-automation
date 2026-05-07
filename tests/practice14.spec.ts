import {test, expect} from '@playwright/test';
import {LoginPage} from '../tests/Pages/Loginpage';
import {DashboardPage} from '../tests/Pages/Dashboardpage';

test ('Successful login with valid credentials', async({page})=>{
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login('student', 'Password123');

    const heading= await dashboardPage.getHEadingText();
    expect(heading).toContain('Logged In Successfully');
});

test ('Login fails with wrong username', async({page})=>{
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login('wronguser', 'Password123');

    const error= await loginPage.getErrorMessage();
    expect(error).toContain('Your username is invalid!');
});

test ('Login fails with wrong Password', async({page})=>{
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login('student', 'wrongpassword');

    const error= await loginPage.getErrorMessage();
    expect(error).toContain('Your password is invalid!');
});