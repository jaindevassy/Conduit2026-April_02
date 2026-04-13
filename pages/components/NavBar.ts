import { Page, Locator } from '@playwright/test';

export class NavBar {
  readonly homeLink: Locator;
  readonly newArticleLink: Locator;
  readonly settingsLink: Locator;
  readonly signInLink: Locator;
  readonly signUpLink: Locator;
  readonly userLink: Locator;

  constructor(private readonly page: Page) {
    this.homeLink       = page.getByRole('link', { name: 'Home' });
    this.newArticleLink = page.locator('nav a.nav-link').filter({ hasText: 'New Article' });
    this.settingsLink   = page.locator('nav a.nav-link').filter({ hasText: 'Settings' });
    this.signInLink     = page.locator('nav a.nav-link').filter({ hasText: 'Sign in' });
    this.signUpLink     = page.locator('nav a.nav-link').filter({ hasText: 'Sign up' });
    this.userLink       = page.locator('nav a.nav-link').filter({ hasNotText: /Home|Sign in|Sign up|New Article|Settings/ });
  }

  async isLoggedIn(): Promise<boolean> {
    try {
      await this.newArticleLink.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async getUsername(): Promise<string> {
    return (await this.userLink.textContent())?.trim() ?? '';
  }

  async clickHome(): Promise<void> {
    await this.homeLink.click();
  }

  async clickNewArticle(): Promise<void> {
    await this.newArticleLink.click();
  }

  async clickSettings(): Promise<void> {
    await this.settingsLink.click();
  }

  async clickSignIn(): Promise<void> {
    await this.signInLink.click();
  }

  async clickSignUp(): Promise<void> {
    await this.signUpLink.click();
  }

  async clickUserProfile(): Promise<void> {
    await this.userLink.click();
  }
}
