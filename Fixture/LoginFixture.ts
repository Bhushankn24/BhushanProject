import { test as base, expect, Page } from '@playwright/test';

type MyFixture = {
    LoggedInPage: Page;
};

const test = base.extend<MyFixture>({
    
    LoggedInPage: async ({ page }, use) => {
        // Navigate to Amazon login page
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await use(page);
    }
});

export { test, expect };