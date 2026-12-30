import { test, expect } from '@playwright/test';

test('Navigate to third tab', async ({ browser }) => {

    const context = await browser.newContext();

    // Open first tab
    const page1 = await context.newPage();
    await page1.goto('https://www.google.com');

    // Open second tab
    const page2 = await context.newPage();
    await page2.goto('https://www.amazon.in');

    // Open third tab
    const page3 = await context.newPage();
    await page3.goto('https://www.flipkart.com');

    // Get all opened tabs
    const allTabs = context.pages();

    // Navigate to third tab
    const thirdTab = allTabs[2];

    // Perform action on third tab
    console.log(await thirdTab.title());

    await thirdTab.screenshot({ path: 'thirdTab.png' });

    await context.close();
});