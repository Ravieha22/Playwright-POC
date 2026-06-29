import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {

    readonly productLink: (productName: string) => Locator;
    readonly addToCartButton: Locator;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly productDescription: Locator;

    constructor(page: Page) {
        super(page);
        this.productLink = (productName: string) => page.locator(`a:has-text("${productName}")`);
        this.addToCartButton = page.locator('a:has-text("Add to cart")');
        this.productName = page.locator('h2.name');
        this.productPrice = page.locator('h3.price-container');
        this.productDescription = page.locator('#more-information p');
    }

    async selectProduct(productName: string) {
        await this.productLink(productName).click();
    }

    async clickAddToCart() {
        await this.addToCartButton.click();
    }

    async getProductName(): Promise<string> {
        return await this.productName.textContent() ?? '';
    }

    async getProductPrice(): Promise<string> {
        return await this.productPrice.textContent() ?? '';
    }
}
