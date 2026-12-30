
import { test, expect } from '@playwright/test';

test('Search laptop and select lowest priced product', async ({ page }) => {

    // Step 1: Open Amazon
    await page.goto('https://www.amazon.in/ref=nav_logo');
  
   
    // Step 3: Enter Laptop in search box
    await page.locator('#twotabsearchtextbox').fill('Laptop');

    // Step 4: Click Search
    await page.locator('#nav-search-submit-button').click();

    // Step 5: Sort products by Price: Low to High
    await page.locator('#s').selectOption('price-asc-rank');

    // Wait for sorted results
    await page.waitForLoadState('domcontentloaded');

    // Step 6: Find the first product
    const firstProduct = page.locator(
        'div[data-component-type="s-search-result"]:not([data-asin=""])'
    ).first();

    // Get product name
    const productName = await firstProduct
        .locator('h2 a span')
        .innerText();

    console.log('Lowest priced laptop:', productName);

    // Click the first product
    await firstProduct.locator('h2 a').click();

    // Verify product page
    await expect(page.locator('#productTitle')).toBeVisible();

});
