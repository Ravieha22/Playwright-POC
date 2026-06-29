import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

    readonly productStoreLogo: Locator;
    readonly welcomeUser: Locator;
    readonly logoutLink: Locator;

    constructor(page: Page) {

        super(page);

        this.productStoreLogo = page.locator('#nava');
        this.welcomeUser = page.locator('#nameofuser');
        this.logoutLink = page.locator('#logout2');

    }

    async verifyLogo() {

        await expect(this.productStoreLogo).toBeVisible();

    }

    async verifyLoggedInUser(username: string) {

        await expect(this.welcomeUser)
            .toHaveText(`Welcome ${username}`);

    }

    async logout() {

        await this.logoutLink.click();

    }

}