import { test, expect } from '../../fixtures/testFixture';
import { handleDialog } from '../../utils/helper';
import { ALERT_MESSAGES } from '../../constants/constants';

test.describe('Product Module', () => {

    test('Verify user can add a product to cart', async ({ loginPage, homePage, page }) => {
        await loginPage.navigateToHomePage();
        await loginPage.login(
            process.env.TEST_USERNAME!,
            process.env.TEST_PASSWORD!
        );
        await homePage.verifyLoggedInUser(process.env.TEST_USERNAME!);

        await page.locator('a:has-text("Samsung galaxy s6")').click();
        await page.locator('a:has-text("Add to cart")').click();

        const message = await handleDialog(page);
        expect(message).toContain(ALERT_MESSAGES.PRODUCT_ADDED);
    });

});
