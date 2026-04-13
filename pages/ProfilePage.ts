import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProfilePage extends BasePage {
  readonly username: Locator;
  readonly bio: Locator;
  readonly avatar: Locator;
  readonly followButton: Locator;
  readonly editSettingsButton: Locator;
  readonly myArticlesTab: Locator;
  readonly favoritedArticlesTab: Locator;
  readonly articlePreviews: Locator;

  constructor(page: Page) {
    super(page);
    this.username             = page.locator('.profile-page .user-info h4');
    this.bio                  = page.locator('.profile-page .user-info p');
    this.avatar               = page.locator('.profile-page .user-img');
    this.followButton         = page.locator('button').filter({ hasText: /Follow/ });
    this.editSettingsButton   = page.getByRole('link', { name: 'Edit Profile Settings' });
    this.myArticlesTab        = page.locator('.articles-toggle .nav-link').filter({ hasText: /My Posts|My Articles/ });
    this.favoritedArticlesTab = page.locator('.articles-toggle .nav-link').filter({ hasText: /Favorited/ });
    this.articlePreviews      = page.locator('.article-preview');
  }

  async goto(username: string): Promise<void> {
    await super.goto(`/@${username}`);
  }

  async getUsername(): Promise<string> {
    return (await this.username.textContent())?.trim() ?? '';
  }

  async getBio(): Promise<string> {
    return (await this.bio.textContent())?.trim() ?? '';
  }

  async follow(): Promise<void> {
    await this.followButton.click();
    await this.page.waitForTimeout(500);
  }

  async getFollowButtonText(): Promise<string> {
    return (await this.followButton.textContent())?.trim() ?? '';
  }

  async switchToMyArticles(): Promise<void> {
    await this.myArticlesTab.click();
    await this.waitForPageLoad();
  }

  async switchToFavoritedArticles(): Promise<void> {
    await this.favoritedArticlesTab.click();
    await this.waitForPageLoad();
  }

  async getArticleTitles(): Promise<string[]> {
    return this.articlePreviews.locator('h1').allTextContents();
  }

  async getArticleCount(): Promise<number> {
    return this.articlePreviews.count();
  }

  async clickEditSettings(): Promise<void> {
    await this.editSettingsButton.click();
    await this.waitForPageLoad();
  }
}
