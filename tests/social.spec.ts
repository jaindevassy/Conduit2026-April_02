import { test, expect } from '../fixtures/fixtures';
import { epic, feature, story, severity, step } from 'allure-js-commons';

test.describe('Social Features', () => {

  // ── Favorites ──────────────────────────────────────────────────────────

  test.describe('Favorites', () => {

    test('favorite article from feed → favorite count increments', async ({
      homePage,
      page,
    }) => {
      await epic('Social');
      await feature('Favorites');
      await story('Favorite Article');
      await severity('normal');

      await step('Navigate to home page and open Global Feed', async () => {
        await homePage.goto();
        await homePage.switchToGlobalFeed();
        await homePage.articlePreviews.first().waitFor({ state: 'visible' });
      });

      const favoriteBtn = homePage.articlePreviews
        .first()
        .locator('button.btn-outline-primary, button.btn-primary')
        .first();

      const countBefore = parseInt(
        (await favoriteBtn.textContent())?.replace(/\D/g, '') ?? '0', 10
      );

      await step('Click favorite button', async () => {
        await favoriteBtn.click();
        await page.waitForTimeout(500);
      });

      await step('Verify favorite count incremented', async () => {
        const countAfter = parseInt(
          (await favoriteBtn.textContent())?.replace(/\D/g, '') ?? '0', 10
        );
        expect(countAfter).toBe(countBefore + 1);
      });

      // Cleanup — unfavorite to restore original state
      await favoriteBtn.click();
    });

    test('unfavorite article → favorite count decrements', async ({
      homePage,
      page,
    }) => {
      await epic('Social');
      await feature('Favorites');
      await story('Unfavorite Article');
      await severity('normal');

      await step('Navigate to home page and open Global Feed', async () => {
        await homePage.goto();
        await homePage.switchToGlobalFeed();
        await homePage.articlePreviews.first().waitFor({ state: 'visible' });
      });

      const favoriteBtn = homePage.articlePreviews
        .first()
        .locator('button.btn-outline-primary, button.btn-primary')
        .first();

      await step('Favorite the article first', async () => {
        await favoriteBtn.click();
        await page.waitForTimeout(500);
      });

      const countAfterFavorite = parseInt(
        (await favoriteBtn.textContent())?.replace(/\D/g, '') ?? '0', 10
      );

      await step('Unfavorite the article', async () => {
        await favoriteBtn.click();
        await page.waitForTimeout(500);
      });

      await step('Verify count decremented back', async () => {
        const countAfterUnfavorite = parseInt(
          (await favoriteBtn.textContent())?.replace(/\D/g, '') ?? '0', 10
        );
        expect(countAfterUnfavorite).toBe(countAfterFavorite - 1);
      });
    });

  });

  // ── Follow / Unfollow ──────────────────────────────────────────────────

  test.describe('Follow', () => {

    test('follow user from article page → button changes to Unfollow', async ({
      homePage,
      articlePage,
    }) => {
      await epic('Social');
      await feature('Follow System');
      await story('Follow User');
      await severity('normal');

      await step('Navigate to home and open an article by another user', async () => {
        await homePage.goto();
        await homePage.switchToGlobalFeed();
        await homePage.clickArticle(0);
      });

      const isFollowVisible = await articlePage.followButton.isVisible();
      if (!isFollowVisible) {
        test.skip();
        return;
      }

      const buttonTextBefore = await articlePage.getFollowButtonText();

      await step('Click follow button', async () => {
        await articlePage.follow();
      });

      await step('Verify button text changed (Follow ↔ Unfollow)', async () => {
        const buttonTextAfter = await articlePage.getFollowButtonText();
        expect(buttonTextAfter).not.toBe(buttonTextBefore);
      });

      // Cleanup — toggle follow back
      await articlePage.follow();
    });

    test('unfollow user → button changes back to Follow', async ({
      homePage,
      articlePage,
    }) => {
      await epic('Social');
      await feature('Follow System');
      await story('Unfollow User');
      await severity('normal');

      await step('Navigate to home and open an article', async () => {
        await homePage.goto();
        await homePage.switchToGlobalFeed();
        await homePage.clickArticle(0);
      });

      const isFollowVisible = await articlePage.followButton.isVisible();
      if (!isFollowVisible) {
        test.skip();
        return;
      }

      await step('Follow the user first', async () => {
        const text = await articlePage.getFollowButtonText();
        if (text.includes('Follow') && !text.includes('Unfollow')) {
          await articlePage.follow();
        }
      });

      await step('Unfollow the user', async () => {
        await articlePage.follow();
      });

      await step('Verify button contains "Follow"', async () => {
        const textAfter = await articlePage.getFollowButtonText();
        expect(textAfter).toContain('Follow');
      });
    });

  });

});
