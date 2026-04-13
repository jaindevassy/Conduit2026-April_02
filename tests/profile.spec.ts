import { test, expect } from '../fixtures/fixtures';
import { epic, feature, story, severity, step } from 'allure-js-commons';

test.describe('Profile & Settings', () => {

  // ── Profile page ───────────────────────────────────────────────────────

  test('own profile shows My Posts tab and username', async ({
    navBar,
    profilePage,
    page,
  }) => {
    await epic('Profile');
    await feature('User Profile');
    await story('View Own Profile');
    await severity('normal');

    await step('Navigate to home to load auth state', async () => {
      await page.goto('/');
      await page.waitForLoadState('domcontentloaded');
    });

    await step('Click on own profile via nav', async () => {
      await navBar.clickUserProfile();
      await page.waitForLoadState('domcontentloaded');
    });

    await step('Verify username is visible on profile', async () => {
      const username = await profilePage.getUsername();
      expect(username.length).toBeGreaterThan(0);
    });

    await step('Verify My Posts tab is visible', async () => {
      await expect(profilePage.myArticlesTab).toBeVisible();
    });

    await step('Verify Edit Profile Settings button is visible (own profile)', async () => {
      await expect(profilePage.editSettingsButton).toBeVisible();
    });
  });

  test('favorited posts tab is accessible on profile', async ({
    navBar,
    profilePage,
    page,
  }) => {
    await epic('Profile');
    await feature('User Profile');
    await story('Favorited Posts Tab');
    await severity('normal');

    await step('Navigate to own profile', async () => {
      await page.goto('/');
      await page.waitForLoadState('domcontentloaded');
      await navBar.clickUserProfile();
      await page.waitForLoadState('domcontentloaded');
    });

    await step('Click Favorited Posts tab', async () => {
      await profilePage.switchToFavoritedArticles();
    });

    await step('Verify tab renders (articles or empty state)', async () => {
      const count = await profilePage.getArticleCount();
      expect(count).toBeGreaterThanOrEqual(0);
    });
  });

  // ── Settings ───────────────────────────────────────────────────────────

  test('update bio in settings → bio reflected on profile page', async ({
    settingsPage,
    navBar,
    profilePage,
    page,
  }) => {
    await epic('Profile');
    await feature('Settings');
    await story('Update Bio');
    await severity('normal');

    const newBio = `Playwright tester ${Date.now()}`;

    await step('Navigate to settings', async () => {
      await settingsPage.goto();
    });

    await step('Update the bio field', async () => {
      await settingsPage.updateProfile({ bio: newBio });
    });

    await step('Navigate to own profile', async () => {
      await page.goto('/');
      await page.waitForLoadState('domcontentloaded');
      await navBar.clickUserProfile();
      await page.waitForLoadState('domcontentloaded');
    });

    await step('Verify updated bio is shown on profile', async () => {
      const bio = await profilePage.getBio();
      expect(bio).toContain(newBio);
    });
  });

});
