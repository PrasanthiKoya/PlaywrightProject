import {Page, Locator} from '@playwright/test';
import { expect } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    private productsTitle: Locator;
    private productItems: Locator;
    private cartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productsTitle = this.page.getByText('Products');
        this.productItems = this.page.locator('.inventory_item');
        this.cartButton = this.page.getByRole('button', { name: 'Add to cart' });
    }

    async verifyProductsPage() {
        await expect(this.productsTitle).toBeVisible();
        await expect(this.productItems).toHaveCount(6);
    }

    async addProductToCart(productName: string) {
        const productLocator = this.productItems.filter({ hasText: productName });
        await productLocator.getByRole('button', { name: 'Add to cart' }).click();
    }
}   