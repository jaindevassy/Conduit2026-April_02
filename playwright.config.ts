import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ override: true });

export default defineConfig({
  testDir: './tests',
fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 10_000 },

  reporter: [
    ['list'],
    [
      'allure-playwright',
      {
        detail: true,
        outputFolder: 'allure-results',
        suiteTitle: false,
      },
    ],
  ],

  use: {
    baseURL: process.env.BASE_URL ?? 'https://conduit.bondaracademy.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
  },

  projects: [
    // ── Setup project — logs in and saves .auth/user.json ─────────────────
    {
      name: 'setup',
      use: { ...devices['Desktop Chrome'] },
      testMatch: ['**/auth.setup.ts'],
    },

    // ── Authenticated tests — depend on setup ─────────────────────────────
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/user.json',
      },
      dependencies: ['setup'],
      testIgnore: ['**/auth.spec.ts', '**/auth.setup.ts'],
    },

    // ── Auth UI tests — run without storageState ──────────────────────────
    {
      name: 'no-auth',
      use: { ...devices['Desktop Chrome'] },
      testMatch: ['**/auth.spec.ts'],
    },
  ],
});
