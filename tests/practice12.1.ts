import { expect, Locator, Page } from '@playwright/test';
export class LoginPage {

 readonly page: Page;
 readonly usernameInput: Locator;
 readonly passwordInput: Locator;
 readonly loginButton: Locator;

 constructor(page: Page) {
   this.page = page;
   this.usernameInput = page.locator('[data-test="username"]');
   this.passwordInput = page.locator('[data-test="password"]');
   this.loginButton = page.locator('[data-test="login-button"]');
 }

 async navigate() {
   await this.page.goto('https://www.saucedemo.com/');
 }

 async executeLogin(usernameText: string, passwordText: string) {
   await this.usernameInput.fill(usernameText);
   await this.passwordInput.fill(passwordText);
   await this.loginButton.click();
 }
}
    