import { Page, Locator, expect } from '@playwright/test';

import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

    // readonly page: Page;

    // Locators
    readonly loginLink: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly welcomeUser: Locator;

    constructor(page: Page) {

        super(page);
        this.loginLink = page.locator('#login2');
        this.usernameInput = page.locator('#loginusername');
        this.passwordInput = page.locator('#loginpassword');
        this.loginButton = page.locator('button[onclick="logIn()"]');
        this.welcomeUser = page.locator('#nameofuser');
    }

    async navigateToHomePage() {
        await this.navigate();
    }

    async clickLoginLink() {
        await this.loginLink.click();
        await this.page.locator('#logInModal').waitFor({ state: 'visible' });
    }

    async enterUsername(username: string) {
        await this.usernameInput.fill(username);
    }

    async enterPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    async login(username: string, password: string) {
        await this.clickLoginLink();
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

    // async verifySuccessfulLogin(username: string) {

    //     await expect(this.welcomeUser)
    //         .toHaveText(`Welcome ${username}`);

    // }

}