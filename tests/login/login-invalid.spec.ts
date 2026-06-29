import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { loginData } from '../../test-data/loginData';
import { ALERT_MESSAGES } from '../../constants/constants';

test.describe('Login Module - Invalid Scenarios', () => {

    test('Verify wrong password shows alert', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToHomePage();

        const dialogPromise = page.waitForEvent('dialog', { timeout: 10000 });
        await loginPage.login(
            loginData.invalidUser.username,
            loginData.invalidUser.password
        );

        const dialog = await dialogPromise;
        expect(dialog.message()).toBe(ALERT_MESSAGES.WRONG_PASSWORD);
        await dialog.accept();

    });

});
