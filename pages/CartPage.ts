import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

    readonly cartLink: Locator;
    readonly placeOrderButton: Locator;
    readonly totalPrice: Locator;
    readonly cartItems: Locator;
    readonly deleteLink: Locator;

    constructor(page: Page) {
        super(page);
        this.cartLink = page.locator('#cartur');
        this.placeOrderButton = page.locator('button[data-target="#orderModal"]');
        this.totalPrice = page.locator('#totalp');
        this.cartItems = page.locator('.success');
        this.deleteLink = page.locator('a:has-text("Delete")');
    }

    async openCart() {
        await this.cartLink.click();
    }

    async clickPlaceOrder() {
        await this.placeOrderButton.click();
    }

    async getTotalPrice(): Promise<string> {
        return await this.totalPrice.textContent() ?? '';
    }

    async getCartItemCount(): Promise<number> {
        return await this.cartItems.count();
    }

    async removeFirstItem() {
        await this.deleteLink.first().click();
    }

    async verifyCartIsEmpty() {
        await expect(this.cartItems).toHaveCount(0);
    }
}
