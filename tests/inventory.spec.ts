import { test, expect } from '../fixtures/test-fixtures';

test.describe('Inventory and cart', () => {
  test('price sort low to high is ordered correctly', async ({ loggedIn }) => {
    await loggedIn.sortBy('lohi');
    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('price sort high to low is ordered correctly', async ({ loggedIn }) => {
    await loggedIn.sortBy('hilo');
    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('name sort Z to A is ordered correctly', async ({ loggedIn }) => {
    await loggedIn.sortBy('za');
    const names = await loggedIn.itemNames.allTextContents();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('cart badge tracks adds and removes @smoke', async ({ loggedIn }) => {
    await loggedIn.addToCart('Sauce Labs Backpack');
    await loggedIn.addToCart('Sauce Labs Bike Light');
    await expect(loggedIn.cartBadge).toHaveText('2');

    await loggedIn.removeFromCart('Sauce Labs Backpack');
    await expect(loggedIn.cartBadge).toHaveText('1');

    await loggedIn.removeFromCart('Sauce Labs Bike Light');
    await expect(loggedIn.cartBadge).toBeHidden();
  });

  test('cart keeps items across page navigation', async ({ loggedIn, cartPage, page }) => {
    await loggedIn.addToCart('Sauce Labs Onesie');
    await page.reload();
    await loggedIn.openCart();
    await cartPage.expectLoaded();
    await cartPage.expectItems(['Sauce Labs Onesie']);
  });
});
