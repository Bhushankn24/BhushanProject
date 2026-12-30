import {test, expect} from '@playwright/test';
import LoginPage from '../../../Pages/LoginePage';

test('Login Page Test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto('https://testautomationpractice.blogspot.com/');
    await loginPage.enterName('Bhushan');
    await loginPage.enterEmail('Bhushanlr143@gmail.com');
})