import { Page, Locator } from '@playwright/test';
export class LoginPage {
    private page: Page;
    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;
    private errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#submit');
        this.errorMessage = page.locator('#error');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://practicetestautomation.com/practice-test-login/');
    }
    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
    async getErrorMessage(): Promise<string | null> {
        return await this.errorMessage.textContent();
    }
}