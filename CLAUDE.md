# CLAUDE.md — Conduit Playwright Test Suite

## Project Overview
Playwright + TypeScript E2E test suite for [Conduit](https://conduit.bondaracademy.com/) (RealWorld blog demo app).

## Stack
- **Test framework**: Playwright with TypeScript
- **Pattern**: Page Object Model (POM)
- **Auth strategy**: StorageState (UI login via setup project, reused across authenticated tests)
- **Reporting**: Allure Reports (`allure-playwright`)
- **CI/CD**: GitHub Actions (triggers on branches ending with `test`)

## Project Structure
```
├── .github/workflows/playwright.yml   ← CI/CD pipeline
├── pages/                             ← Page Object classes
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── RegisterPage.ts
│   ├── HomePage.ts
│   ├── ArticlePage.ts
│   ├── EditorPage.ts
│   ├── ProfilePage.ts
│   ├── SettingsPage.ts
│   └── components/NavBar.ts
├── .auth/user.json                    ← Saved auth state (gitignored)
├── tests/                             ← Test spec files
│   ├── auth.setup.ts                  ← Setup project: UI login + storageState save
│   ├── auth.spec.ts
│   ├── articles.spec.ts
│   ├── feed.spec.ts
│   ├── comments.spec.ts
│   ├── social.spec.ts
│   └── profile.spec.ts
├── fixtures/fixtures.ts               ← Custom test fixtures
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

## Environment Variables
Copy `.env.example` to `.env` for local runs. In CI, set as GitHub Secrets.

| Variable   | Description                        |
|------------|------------------------------------|
| `BASE_URL`  | App base URL                       |
| `USERNAME`  | Login email for test user          |
| `PASSWORD`  | Login password for test user       |
| `GIT_URL`   | GitHub repository URL              |

## Common Commands
```bash
npm test                  # Run all tests (headless)
npm run test:headed       # Run tests with browser visible
npm run test:ui           # Open Playwright UI mode
npx playwright test --grep "auth"   # Run tests matching pattern
npm run allure:generate   # Generate Allure report from results
npm run allure:open       # Open generated report in browser
npm run report            # Generate + open in one step
```

## StorageState Strategy
- `tests/auth.setup.ts` runs as a Playwright **setup project** before authenticated tests
- Logs in via the UI using `LoginPage` POM and saves browser context to `.auth/user.json`
- The `chromium` project declares `dependencies: ['setup']` and loads state via `storageState: '.auth/user.json'`
- Auth tests (`auth.spec.ts`) run under the separate `no-auth` project with no storageState and no dependency on setup

## Page Object Conventions
- All page classes extend `BasePage`
- Locators defined as `readonly` class properties using Playwright locator methods
- Each page has a `goto()` method for direct navigation
- Import `{ test, expect }` from `../fixtures/fixtures.ts` (not from `@playwright/test`)

## CI/CD
- Trigger: any branch ending with `test` (e.g., `feature-test`, `regression-test`)
- Allure report uploaded as artifact with 30-day retention
- Secrets required: `BASE_URL`, `USERNAME`, `PASSWORD`, `GIT_URL`
