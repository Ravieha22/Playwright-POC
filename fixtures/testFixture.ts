import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';
import { loginData } from '../test-data/loginData';

type Pages = {
    loginPage: LoginPage;
    homePage: HomePage;
    cartPage: CartPage;
};

type LoggedInUser = {
    loggedInPage: LoginPage;
};

export const test = base.extend<Pages & LoggedInUser>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
    loggedInPage: async ({ page, loginPage, homePage }, use) => {
        await loginPage.navigateToHomePage();
        await loginPage.login(
            loginData.validUser.username,
            loginData.validUser.password
        );
        await homePage.verifyLoggedInUser(loginData.validUser.username);
        await use(loginPage);
    },
});

export { expect } from '@playwright/test';
