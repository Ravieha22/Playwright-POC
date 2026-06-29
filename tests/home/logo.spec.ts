import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test.describe('Home Page', () => {

    test('Verify product store logo is visible', async ({ page }) => {

        const homePage = new HomePage(page);
        await homePage.navigate();
        await homePage.verifyLogo();

    });

});
