# Playwright + TypeScript Automation Framework

A Playwright + TypeScript test automation framework built from scratch,
tested against the [OrangeHRM open-source demo](https://opensource-demo.orangehrmlive.com).

## What is inside

- **Page Object Model** — `pages/` separates locators and page actions
  from test scripts (`LoginPage`, `DBPage`, shared `BasePage`).
- **Session reuse** — `tests/auth.setup.ts` logs in once and saves the
  session to `.auth/user.json`; tests reuse it instead of logging in
  every time.
- **Custom fixtures** — `fixtures/Base.fixtures.ts` injects page objects
  into tests.
- **Network logging** — `utils/` captures and filters network traffic
  during runs and merges parallel-safe CSV logs after the run
  (`globalTeardown`).
- **Failure artifacts** — trace, screenshot and video are retained on
  test failure (see `playwright.config.ts`).
- **CI** — GitHub Actions runs the suite on every push and pull request
  (`.github/workflows/playwright.yml`) and uploads the HTML report.

## Setup

Requires Node.js 18 or higher.

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

`.env` holds `BASE_URL`, `TEST_USERID` and `TEST_PASSWORD` for the
OrangeHRM demo. Never commit your real `.env` file.

## Run tests

```bash
npm test              # headless run
npm run test:headed   # headed run
npm run test:report   # open the HTML report
```

## Folder structure

```
pages/       Page Object classes and locators
tests/       Auth setup + test specs
fixtures/    Custom test fixtures
utils/       Network logging and teardown helpers
docs/        Notes (locator strategy)
```

## Author

Shivraj Chavan — QA Automation Engineer / SDET
