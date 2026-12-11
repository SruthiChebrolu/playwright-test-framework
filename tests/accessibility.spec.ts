import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../fixtures/test-fixtures';

// Accessibility audits with axe-core. The demo site has known issues, so these
// tests record violations in the report and only fail on "critical" impact.
test.describe('Accessibility', () => {
  test('login page has no critical violations', async ({ loginPage, page }, testInfo) => {
    await loginPage.goto();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    await testInfo.attach('axe-login.json', { body: JSON.stringify(results.violations, null, 2), contentType: 'application/json' });
    expect(results.violations.filter((v) => v.impact === 'critical')).toEqual([]);
  });

  test('inventory page has no critical violations', async ({ loggedIn, page }, testInfo) => {
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    await testInfo.attach('axe-inventory.json', { body: JSON.stringify(results.violations, null, 2), contentType: 'application/json' });
    expect(results.violations.filter((v) => v.impact === 'critical')).toEqual([]);
  });
});
