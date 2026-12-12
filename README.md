# Playwright Test Framework

![Playwright Tests](https://github.com/SruthiChebrolu/playwright-test-framework/actions/workflows/playwright.yml/badge.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Playwright](https://img.shields.io/badge/Playwright-1.48-2EAD33)

An end-to-end UI test framework built with Playwright and TypeScript, using the Page Object Model. It tests the public demo store [saucedemo.com](https://www.saucedemo.com), so anyone can clone it and run the suite.

## Highlights

- **Page Object Model:** each page's locators and actions live in one class under [`pages/`](pages).
- **Custom fixtures:** a `loggedIn` fixture logs in once and hands tests a ready inventory page, keeping specs short.
- **Stable locators:** `data-test` attributes through `getByTestId`, plus role-based locators.
- **Cross-browser and mobile:** Chromium, Firefox, WebKit and a Pixel 7 profile.
- **Data-driven tests:** negative login cases come from a table.
- **Accessibility audits:** axe-core checks WCAG 2.0 A/AA and attaches the full violation list to the report.
- **CI-ready:** GitHub Actions runs every browser in parallel on each push, pull request and weekday morning, with retries, traces, screenshots and videos on failure, plus HTML and JUnit reports.

## Coverage

| Area | Tests |
|---|---|
| Login | valid login, locked-out user, empty username and password, wrong password, protected page redirect |
| Inventory | price sort (both directions), name sort, cart badge on add and remove, cart persists across reload |
| Checkout | full order flow, item total plus tax equals order total, required field validation |
| Accessibility | login and inventory pages, WCAG 2.0 A/AA |

## Project structure

```
pages/        Page objects (Login, Inventory, Cart, Checkout)
fixtures/     Custom Playwright fixtures
data/         Test users and customer data
tests/        Specs, tagged @smoke for the fast path
.github/      CI workflow
```

## Run it

```bash
npm ci
npx playwright install
npm test                         # all browsers
npm run test:chromium            # one browser
npx playwright test --grep @smoke
npm run report                   # open the HTML report
```

Set `BASE_URL` to point the suite at another environment.

## Migrating from Selenium

Coming from Selenium with Java and TestNG, the main changes are:

- **Waits:** Playwright auto-waits on actions and web-first assertions such as `toHaveText`, so explicit waits and sleeps go away. This removes most flaky failures.
- **Setup:** fixtures replace `@BeforeMethod` setup.
- **Browsers:** projects in the config replace separate browser drivers.
- **Debugging:** traces show every step, the network and the DOM for a failed test.

## License

MIT

## Author

Venkata Sai Sruthi Chebrolu · [Portfolio](https://sruthichebrolu.github.io) · [LinkedIn](https://www.linkedin.com/in/venkata10)
