import { test, expect } from '../fixtures/fixtures';
import { epic, feature, story, severity, tag, step } from 'allure-js-commons';

test.describe('Authentication', () => {

  // ── Login ──────────────────────────────────────────────────────────────

  test.describe('Login', () => {

    test('valid credentials → redirects to home and shows username in nav', async ({
      loginPage,
      navBar,
    }) => {
      await epic('Authentication');
      await feature('Login');
      await story('Valid Login');
      await severity('critical');
      await tag('smoke');

      await step('Navigate to login page', async () => {
        await loginPage.goto();
      });

      await step('Submit valid credentials', async () => {
        await loginPage.login(
          process.env.USERNAME ?? '',
          process.env.PASSWORD ?? ''
        );
      });

      await step('Verify user is logged in', async () => {
        expect(await navBar.isLoggedIn()).toBe(true);
        await expect(navBar.signInLink).not.toBeVisible();
        await expect(navBar.newArticleLink).toBeVisible();
      });
    });

    test('invalid password → shows error message', async ({ loginPage }) => {
      await epic('Authentication');
      await feature('Login');
      await story('Invalid Login');
      await severity('normal');

      await step('Navigate to login page', async () => {
        await loginPage.goto();
      });

      await step('Submit wrong password', async () => {
        await loginPage.login(process.env.USERNAME ?? '', 'wrong-password-123');
      });

      await step('Verify error message is shown', async () => {
        const errors = await loginPage.getErrorMessages();
        expect(errors.length).toBeGreaterThan(0);
      });
    });

  });

  // ── Register ───────────────────────────────────────────────────────────

  test.describe('Register', () => {

    test('new user registration → auto-login and redirects home', async ({
      registerPage,
      navBar,
    }) => {
      await epic('Authentication');
      await feature('Registration');
      await story('New User Registration');
      await severity('critical');
      await tag('smoke');

      // Max username length is 20 — use last 11 digits of timestamp (8 + 11 = 19 chars)
      const suffix   = Date.now().toString().slice(-11);
      const username = `testuser${suffix}`;
      const email    = `testuser${suffix}@example.com`;
      const password = 'TestPassword123!';

      await step('Navigate to register page', async () => {
        await registerPage.goto();
      });

      await step('Fill registration form and submit', async () => {
        await registerPage.register(username, email, password);
      });

      await step('Verify auto-login after registration', async () => {
        expect(await navBar.isLoggedIn()).toBe(true);
        await expect(navBar.newArticleLink).toBeVisible();
      });
    });

    test('duplicate email → shows error', async ({ registerPage }) => {
      await epic('Authentication');
      await feature('Registration');
      await story('Duplicate Email');
      await severity('normal');

      await step('Navigate to register page', async () => {
        await registerPage.goto();
      });

      await step('Submit registration with existing email', async () => {
        await registerPage.register('dupuser99', process.env.USERNAME ?? '', 'AnyPass123!');
      });

      await step('Verify error is shown', async () => {
        const errors = await registerPage.getErrorMessages();
        expect(errors.length).toBeGreaterThan(0);
      });
    });

  });

  // ── Logout ─────────────────────────────────────────────────────────────

  test.describe('Logout', () => {

    test('logout from settings → nav reverts to Sign in / Sign up', async ({
      loginPage,
      settingsPage,
      navBar,
    }) => {
      await epic('Authentication');
      await feature('Logout');
      await story('Logout via Settings');
      await severity('critical');
      await tag('smoke');

      await step('Login first', async () => {
        await loginPage.goto();
        await loginPage.login(process.env.USERNAME ?? '', process.env.PASSWORD ?? '');
        expect(await navBar.isLoggedIn()).toBe(true);
      });

      await step('Navigate to settings', async () => {
        await settingsPage.goto();
      });

      await step('Click logout', async () => {
        await settingsPage.logout();
      });

      await step('Verify logged out state in nav', async () => {
        await expect(navBar.signInLink).toBeVisible();
        await expect(navBar.signUpLink).toBeVisible();
        await expect(navBar.newArticleLink).not.toBeVisible();
      });
    });

  });

});
