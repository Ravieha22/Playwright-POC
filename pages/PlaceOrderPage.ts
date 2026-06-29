import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PlaceOrderPage extends BasePage {

    readonly nameInput: Locator;
    readonly countryInput: Locator;
    readonly cityInput: Locator;
    readonly creditCardInput: Locator;
    readonly monthInput: Locator;
    readonly yearInput: Locator;
    readonly purchaseButton: Locator;
    readonly successMessage: Locator;
    readonly okButton: Locator;

    constructor(page: Page) {
        super(page);
        this.nameInput = page.locator('#name');
        this.countryInput = page.locator('#country');
        this.cityInput = page.locator('#city');
        this.creditCardInput = page.locator('#card');
        this.monthInput = page.locator('#month');
        this.yearInput = page.locator('#year');
        this.purchaseButton = page.locator('button[onclick="purchaseOrder()"]');
        this.successMessage = page.locator('.sweet-alert h2');
        this.okButton = page.locator('.confirm');
    }

    async fillOrderDetails(details: {
        name: string;
        country: string;
        city: string;
        card: string;
        month: string;
        year: string;
    }) {
        await this.nameInput.fill(details.name);
        await this.countryInput.fill(details.country);
        await this.cityInput.fill(details.city);
        await this.creditCardInput.fill(details.card);
        await this.monthInput.fill(details.month);
        await this.yearInput.fill(details.year);
    }

    async clickPurchase() {
        await this.purchaseButton.click();
    }

    async verifyOrderSuccess() {
        await expect(this.successMessage).toHaveText('Thank you for your purchase!');
    }

    async clickOk() {
        await this.okButton.click();
    }
}
