import { test, expect } from '../fixtures/test-fixtures';
import { CUSTOMER } from '../data/users';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedIn, cartPage }) => {
    await loggedIn.addToCart('Sauce Labs Backpack');
    await loggedIn.addToCart('Sauce Labs Fleece Jacket');
    await loggedIn.openCart();
    await cartPage.checkout();
  });

  test('completes an order end to end @smoke', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation(CUSTOMER);
    await checkoutPage.finish();
  });

  test('order total equals item total plus tax', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation(CUSTOMER);
    const { itemTotal, tax, total } = await checkoutPage.amounts();
    expect(itemTotal).toBeCloseTo(29.99 + 49.99, 2);
    expect(total).toBeCloseTo(itemTotal + tax, 2);
  });

  test('requires customer information', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation({ ...CUSTOMER, postalCode: '' });
    await expect(checkoutPage.error).toContainText('Postal Code is required');
  });
});
