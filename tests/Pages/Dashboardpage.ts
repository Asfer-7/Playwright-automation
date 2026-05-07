import { Page, Locator } from '@playwright/test';
export class DashboardPage {
    private page: Page;
    private successHeading: Locator;
    private logoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.successHeading = page.locator('h1');
        this.logoutButton = page.locator('.wp-block-button_link');
    }
    async getHeadingText(): Promise<string | null> {
        return await this.successHeading.textContent();
    }
    async logout(): Promise<void> {
        await this.logoutButton.click();
    }
}