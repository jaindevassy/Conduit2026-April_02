import { test, expect } from '../fixtures/fixtures';
import { epic, feature, story, severity, tag, step } from 'allure-js-commons';

test.describe('Feed', () => {

  // ── Global Feed ────────────────────────────────────────────────────────

  test('global feed shows articles list', async ({ homePage }) => {
    await epic('Feed');
    await feature('Feed Navigation');
    await story('Global Feed');
    await severity('critical');
    await tag('smoke');

    await step('Navigate to home page', async () => {
      await homePage.goto();
    });

    await step('Switch to Global Feed tab', async () => {
      await homePage.switchToGlobalFeed();
    });

    await step('Verify articles are listed', async () => {
      const count = await homePage.getArticleCount();
      expect(count).toBeGreaterThan(0);
    });

    await step('Verify Global Feed tab is active', async () => {
      const activeTab = await homePage.getActiveTab();
      expect(activeTab).toContain('Global Feed');
    });
  });

  // ── Personal Feed ──────────────────────────────────────────────────────

  test('personal feed tab is visible when authenticated', async ({ homePage }) => {
    await epic('Feed');
    await feature('Feed Navigation');
    await story('Personal Feed');
    await severity('normal');

    await step('Navigate to home page', async () => {
      await homePage.goto();
    });

    await step('Verify Your Feed tab is present', async () => {
      await expect(homePage.personalFeedTab).toBeVisible();
    });

    await step('Switch to Your Feed', async () => {
      await homePage.switchToPersonalFeed();
    });

    await step('Verify Your Feed tab becomes active', async () => {
      const activeTab = await homePage.getActiveTab();
      expect(activeTab).toContain('Your Feed');
    });
  });

  // ── Tag Filter ─────────────────────────────────────────────────────────

  test('clicking a tag filters the article feed', async ({ homePage }) => {
    await epic('Feed');
    await feature('Feed Navigation');
    await story('Tag Filter');
    await severity('normal');

    await step('Navigate to home page', async () => {
      await homePage.goto();
    });

    await step('Switch to global feed', async () => {
      await homePage.switchToGlobalFeed();
    });

    await step('Click the first available tag in the sidebar', async () => {
      const firstTag = homePage.tagList.first();
      await firstTag.waitFor({ state: 'visible' });
      const tagName = (await firstTag.textContent())?.trim();
      await firstTag.click();

      await step(`Verify feed is filtered by tag: ${tagName}`, async () => {
        const activeTab = await homePage.getActiveTab();
        expect(activeTab).toContain(tagName ?? '');
      });
    });
  });

});
