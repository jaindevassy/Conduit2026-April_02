import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly globalFeedTab: Locator;
  readonly personalFeedTab: Locator;
  readonly articleList: Locator;
  readonly articlePreviews: Locator;
  readonly tagList: Locator;
  readonly pagination: Locator;

  constructor(page: Page) {
    super(page);
    this.globalFeedTab    = page.locator('.feed-toggle .nav-link').filter({ hasText: 'Global Feed' });
    this.personalFeedTab  = page.locator('.feed-toggle .nav-link').filter({ hasText: 'Your Feed' });
    this.articleList      = page.locator('.article-preview');
    this.articlePreviews  = page.locator('.article-preview');
    this.tagList          = page.locator('.sidebar .tag-list a');
    this.pagination       = page.locator('.pagination');
  }

  async goto(): Promise<void> {
    await super.goto('/');
  }

  async switchToGlobalFeed(): Promise<void> {
    await this.globalFeedTab.click();
    await this.waitForPageLoad();
  }

  async switchToPersonalFeed(): Promise<void> {
    await this.personalFeedTab.click();
    await this.waitForPageLoad();
  }

  async filterByTag(tag: string): Promise<void> {
    await this.page.getByRole('link', { name: tag }).first().click();
    await this.waitForPageLoad();
  }

  async getArticleTitles(): Promise<string[]> {
    return this.articlePreviews.locator('h1').allTextContents();
  }

  async getArticleCount(): Promise<number> {
    return this.articlePreviews.count();
  }

  async clickArticle(index = 0): Promise<void> {
    await this.articlePreviews.nth(index).locator('h1').click();
    await this.waitForPageLoad();
  }

  async favoriteArticle(index = 0): Promise<number> {
    const btn = this.articlePreviews.nth(index).locator('button.btn-outline-primary, button.btn-primary').first();
    await btn.click();
    const countText = await btn.textContent();
    return parseInt(countText?.replace(/\D/g, '') ?? '0', 10);
  }

  async getActiveTab(): Promise<string> {
    return (await this.page.locator('.feed-toggle .nav-link.active, .feed-toggle .nav-link[class*="active"]').first().textContent())?.trim() ?? '';
  }
}
