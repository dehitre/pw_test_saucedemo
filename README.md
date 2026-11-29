# Playwright Tests for Sauce Demo

Automated UI tests for [Sauce Demo](https://www.saucedemo.com), written in JavaScript with [Playwright](https://playwright.dev).

## Task: Multiple button clicks

1. Open https://www.saucedemo.com
2. Log in
3. Verify that the user is logged in
4. Click all "Add to cart" buttons
5. Verify that they are clicked
6. Click all "Remove" buttons
7. Verify that they are clicked
8. Verify that all product headings are not empty

## What the test checks

- After login, the user lands on the inventory page with the "Products" title.
- Every "Add to cart" button turns into "Remove" after clicking, and no "Add to cart" buttons remain.
- Every "Remove" button turns back into "Add to cart", and no "Remove" buttons remain.
- The number of product headings matches the number of products, and none of them is empty or whitespace-only.

### Design decisions

- **Dynamic number of products.** The task mentions 6 buttons, but the test does not hardcode this number. It counts the products on the page and verifies the behaviour for all of them, so it keeps working if the catalogue changes. To avoid a false pass on an empty page, the test first waits for the products to load and asserts that there is at least one.
- **Web-first assertions.** Counts after clicks are verified with `toHaveCount()`, which retries until the page updates, instead of a one-time `count()` call. This keeps the test stable.
- **Clicking by `first()`.** A clicked button changes its label, so it drops out of the locator. The test always clicks the first remaining button instead of iterating by index.
- **Page Object Model.** Locators and actions for the login and products pages live in `pages/`, while assertions stay in the test.

## Project structure

```
├── .github/workflows/   # GitHub Actions CI
├── pages/
│   ├── login_page.js    # Login page locators and login() action
│   └── products_page.js # Inventory page locators and click helpers
├── tests/
│   └── buttons.spec.js  # Multiple button clicks test
├── .env.example         # Template for environment variables
└── playwright.config.js
```

## Setup

Requirements: [Node.js](https://nodejs.org) (LTS version).

```bash
git clone https://github.com/dehitre/pw_test_saucedemo.git
cd pw_test_saucedemo
npm install
npx playwright install
```

Create a `.env` file in the project root (see `.env.example`):

```
BASE_URL=https://www.saucedemo.com
USER_LOGIN=standard_user
USER_PASSWORD=secret_sauce
```

The credentials are the public test user listed on the Sauce Demo login page. The `.env` file is excluded from the repository via `.gitignore`.

## Running the tests

```bash
# Run all tests
npx playwright test

# Run in headed mode
npx playwright test --headed

# Run in UI mode
npx playwright test --ui

# Open the HTML report
npx playwright show-report
```

## Configuration notes

- `baseURL` is read from the `BASE_URL` environment variable, so tests use relative paths like `page.goto('/')`.
- `testIdAttribute` is set to `data-test`, because Sauce Demo uses this attribute instead of the default `data-testid`. This allows using `page.getByTestId(...)`.

## CI

Tests run on GitHub Actions. Since `.env` is not committed, the variables must be added as repository secrets in **Settings → Secrets and variables → Actions**: `BASE_URL`, `USER_LOGIN`, `USER_PASSWORD`.
