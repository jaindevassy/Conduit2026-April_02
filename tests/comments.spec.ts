import { test, expect } from '../fixtures/fixtures';
import { epic, feature, story, severity, step } from 'allure-js-commons';

test.describe('Comments', () => {

  test('add comment → comment appears in list', async ({
    editorPage,
    articlePage,
  }) => {
    await epic('Comments');
    await feature('Comment Management');
    await story('Add Comment');
    await severity('normal');

    const commentText = `Test comment ${Date.now()}`;

    await step('Create an article to comment on', async () => {
      await editorPage.goto();
      await editorPage.createArticle(
        `Commentable Article ${Date.now()}`,
        'desc',
        'body'
      );
    });

    await step('Post a comment', async () => {
      await articlePage.addComment(commentText);
    });

    await step('Verify comment appears in the comment list', async () => {
      const comments = await articlePage.getComments();
      expect(comments).toContain(commentText);
    });
  });

  test('delete own comment → comment is removed from list', async ({
    editorPage,
    articlePage,
  }) => {
    await epic('Comments');
    await feature('Comment Management');
    await story('Delete Comment');
    await severity('normal');

    const commentText = `Delete me comment ${Date.now()}`;

    await step('Create an article and add a comment', async () => {
      await editorPage.goto();
      await editorPage.createArticle(
        `Article For Comment Deletion ${Date.now()}`,
        'desc',
        'body'
      );
      await articlePage.addComment(commentText);
    });

    await step('Verify comment was added', async () => {
      const commentsBefore = await articlePage.getComments();
      expect(commentsBefore).toContain(commentText);
    });

    await step('Delete the comment', async () => {
      await articlePage.deleteComment(0);
    });

    await step('Verify comment is no longer in the list', async () => {
      const commentsAfter = await articlePage.getComments();
      expect(commentsAfter).not.toContain(commentText);
    });
  });

});
