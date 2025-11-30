# Automation — Playwright

This folder contains a small Playwright E2E test setup to validate the app homepage.

Getting started
---------------
1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers (required the first time):

```bash
npx playwright install
```

3. Run the E2E tests (Playwright will start the dev server automatically when run locally):

```bash
npm run test:e2e
```

Or run tests in headed mode during development:

```bash
npm run test:e2e:headed
```

Notes
-----
- On CI you should run `npm ci` then `npx playwright install --with-deps` to prepare browsers.
