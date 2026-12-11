import { test, expect } from '../fixtures/test-fixtures';
import { PASSWORD, USERS } from '../data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(USERS.standard, PASSWORD);
    await inventoryPage.expectLoaded();
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('locked out user sees a clear error', async ({ loginPage }) => {
    await loginPage.login(USERS.lockedOut, PASSWORD);
    await expect(loginPage.error).toContainText('Sorry, this user has been locked out.');
  });

  const invalid = [
    { name: 'empty username', user: '', pass: PASSWORD, message: 'Username is required' },
    { name: 'empty password', user: USERS.standard, pass: '', message: 'Password is required' },
    { name: 'wrong password', user: USERS.standard, pass: 'wrong', message: 'do not match any user' },
  ];

  for (const c of invalid) {
    test(`rejects ${c.name}`, async ({ loginPage, page }) => {
      await loginPage.login(c.user, c.pass);
      await expect(loginPage.error).toContainText(c.message);
      await expect(page).not.toHaveURL(/inventory/);
    });
  }

  test('protected page redirects to login without a session', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await expect(loginPage.error).toContainText("You can only access '/inventory.html' when you are logged in.");
  });
});
