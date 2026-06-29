import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { HomePage } from '../../pages/HomePage';
import { loginData } from '../../test-data/loginData';

test.describe('Login Module', () => {

    test('Verify successful login', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const homePage = new HomePage(page);

        await loginPage.navigateToHomePage();

        await loginPage.login(
            loginData.validUser.username,
            loginData.validUser.password
        );

        // await homePage.verifyLoggedInUser(
        //     loginData.validUser.username
        // );

    });

});