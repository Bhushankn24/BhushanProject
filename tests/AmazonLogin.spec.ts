import {test, expect} from '@playwright/test';
test ('Amazon Login', async ({page}) => {

await page.goto('https://www.amazon.in/ref=nav_logo');
const searchBox = await page.locator('//input[@id="twotabsearchtextbox"]');
await searchBox.fill('Asus laptop');
//await searchBox.press('Enter');
await page.locator("//input[@id='nav-search-submit-button']").first().click();
//await page.waitForTimeout(5000);
await page.getByText('Vivobook 15 (2026)').click();

});