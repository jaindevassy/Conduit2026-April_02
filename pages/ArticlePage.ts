import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ArticlePage extends BasePage {
  readonly articleTitle: Locator;
  readonly articleBody: Locator;
  readonly tagList: Locator;
  readonly favoriteButton: Locator;
  readonly editButton: Locator;
  readonly deleteButton: Locator;
  readonly commentInput: Locator;
  readonly postCommentButton: Locator;
  readonly commentList: Locator;
  readonly followButton: Locator;

  constructor(page: Page) {
    super(page);
    this.articleTitle     = page.locator('.article-page h1');
    this.articleBody      = page.locator('.article-content');
    this.tagList          = page.locator('.article-page .tag-list .tag-default');
    this.favoriteButton   = page.locator('button.btn-outline-primary, button.btn-primary').filter({ hasText: /Favorite/ }).first();
    this.editButton       = page.getByRole('link', { name: 'Edit Article' }).first();
    this.deleteButton     = page.locator('button').filter({ hasText: 'Delete Article' }).first();
    this.commentInput     = page.locator('textarea[placeholder="Write a comment..."]');
    this.postCommentButton = page.locator('button').filter({ hasText: 'Post Comment' });
    this.commentList      = page.locator('.card').filter({ has: page.locator('.card-text') });
    this.followButton     = page.locator('button').filter({ hasText: /Follow/ }).first();
  }

  async getTitle(): Promise<string> {
    return (await this.articleTitle.textContent())?.trim() ?? '';
  }

  async getTags(): Promise<string[]> {
    const raw = await this.tagList.allTextContents();
    return raw.map(t => t.trim());
  }

  async clickEdit(): Promise<void> {
    await this.editButton.click();
    await this.waitForPageLoad();
  }

  async deleteArticle(): Promise<void> {
    await this.deleteButton.click();
    await this.waitForPageLoad();
  }

  async favorite(): Promise<void> {
    await this.favoriteButton.click();
  }

  async getFavoriteCount(): Promise<number> {
    const text = await this.favoriteButton.textContent();
    return parseInt(text?.replace(/\D/g, '') ?? '0', 10);
  }

  async addComment(text: string): Promise<void> {
    await this.commentInput.fill(text);
    await this.postCommentButton.click();
    await this.page.waitForTimeout(500);
  }

  async getComments(): Promise<string[]> {
    const raw = await this.commentList.locator('.card-text').allTextContents();
    return raw.map(t => t.trim());
  }

  async deleteComment(index = 0): Promise<void> {
    await this.commentList.nth(index).locator('button, .ion-trash-a').last().click();
    await this.page.waitForTimeout(500);
  }

  async getCommentCount(): Promise<number> {
    return this.commentList.count();
  }

  async follow(): Promise<void> {
    await this.followButton.click();
  }

  async getFollowButtonText(): Promise<string> {
    return (await this.followButton.textContent())?.trim() ?? '';
  }
}
