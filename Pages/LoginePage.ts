import type { Page } from '@playwright/test';

export default class LoginPage {
    readonly page: Page;

    constructor(page: Page) 
    {
        this.page = page;
    }

    async enterName(name: string) {
        await this.page.locator('#name').fill(name);
    }

    async enterEmail(email: string) {
        await this.page.locator('#email').fill(email);
    }
}


