import { test, expect } from '../fixtures/fixtures';
import { epic, feature, story, severity, tag, step } from 'allure-js-commons';

test.describe('Article Management', () => {

  // ── Create ─────────────────────────────────────────────────────────────

  test('create article → appears on article detail page', async ({
    editorPage,
    articlePage,
  }) => {
    await epic('Articles');
    await feature('Article Management');
    await story('Create Article');
    await severity('critical');
    await tag('smoke');

    const title       = `Test Article ${Date.now()}`;
    const description = 'A test article description';
    const body        = '## Hello World\n\nThis is a test article body.';
    const tags        = ['playwright', 'test'];

    await step('Navigate to editor', async () => {
      await editorPage.goto();
    });

    await step('Fill and publish article', async () => {
      await editorPage.createArticle(title, description, body, tags);
    });

    await step('Verify article detail page shows correct title', async () => {
      expect(await articlePage.getTitle()).toBe(title);
    });

    await step('Verify tags are present on article', async () => {
      const articleTags = (await articlePage.getTags()).map(t => t.toLowerCase());
      expect(articleTags).toContain('playwright');
      expect(articleTags).toContain('test');
    });
  });

  // ── Edit ───────────────────────────────────────────────────────────────

  test('edit own article → updated title is reflected', async ({
    editorPage,
    articlePage,
  }) => {
    await epic('Articles');
    await feature('Article Management');
    await story('Edit Article');
    await severity('normal');

    const originalTitle = `Edit Me ${Date.now()}`;
    const updatedTitle  = `Edited ${Date.now()}`;

    await step('Create an article first', async () => {
      await editorPage.goto();
      await editorPage.createArticle(originalTitle, 'desc', 'body content');
    });

    await step('Click edit on the article', async () => {
      await articlePage.clickEdit();
    });

    await step('Update the title', async () => {
      await editorPage.titleInput.clear();
      await editorPage.titleInput.fill(updatedTitle);
      await editorPage.publish();
    });

    await step('Verify title is updated', async () => {
      expect(await articlePage.getTitle()).toBe(updatedTitle);
    });
  });

  // ── Delete ─────────────────────────────────────────────────────────────

  test('delete own article → redirected to home', async ({
    editorPage,
    articlePage,
    page,
  }) => {
    await epic('Articles');
    await feature('Article Management');
    await story('Delete Article');
    await severity('normal');

    const title = `Delete Me ${Date.now()}`;

    await step('Create an article to delete', async () => {
      await editorPage.goto();
      await editorPage.createArticle(title, 'desc', 'body content');
    });

    await step('Delete the article', async () => {
      await articlePage.deleteArticle();
    });

    await step('Verify redirect to home page', async () => {
      await expect(page).toHaveURL('/');
    });
  });

  // ── View ───────────────────────────────────────────────────────────────

  test('view article detail → title, body and tags are visible', async ({
    editorPage,
    articlePage,
  }) => {
    await epic('Articles');
    await feature('Article Management');
    await story('View Article');
    await severity('normal');

    const title = `View Test ${Date.now()}`;

    await step('Create article to view', async () => {
      await editorPage.goto();
      await editorPage.createArticle(title, 'View description', 'View body content', ['viewtag']);
    });

    await step('Verify article title is correct', async () => {
      expect(await articlePage.getTitle()).toBe(title);
    });

    await step('Verify article body is visible', async () => {
      await expect(articlePage.articleBody).toBeVisible();
    });

    await step('Verify tag is present', async () => {
      const tags = (await articlePage.getTags()).map(t => t.toLowerCase());
      expect(tags).toContain('viewtag');
    });
  });

});
