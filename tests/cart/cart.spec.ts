import { test, expect } from '../../fixtures/testFixture';

test.describe('Cart Module', () => {

    test('Verify cart is empty for a new user', async ({ loginPage, homePage, cartPage }) => {
        await loginPage.navigateToHomePage();
        await loginPage.login(
            process.env.TEST_USERNAME!,
            process.env.TEST_PASSWORD!
        );
        await homePage.verifyLoggedInUser(process.env.TEST_USERNAME!);
        await cartPage.openCart();
        await expect(cartPage.totalPrice).toHaveText('');
    });

});
