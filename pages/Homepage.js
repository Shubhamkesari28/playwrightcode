const { expect } = require('@playwright/test');

exports.HomePage = class HomePage {
    constructor(page) {

        this.page = page
        this.product_store_link = page.getByRole('link', { name: 'PRODUCT STORE' })
    }
    async isLoaded() {
        await expect(this.product_store_link).toBeVisible();
    }

}