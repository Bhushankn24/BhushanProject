import { test, expect } from '../Fixture/LoginFixture.ts';

test('Click product', async ({ LoggedInPage }) => {
    await LoggedInPage.locator('[data-test="inventory-item-name"]').first().click();
  await LoggedInPage.locator('[data-test="add-to-cart"]').click();
  await expect(
    LoggedInPage.locator('.shopping_cart_badge')
  ).toHaveText('1');
});


