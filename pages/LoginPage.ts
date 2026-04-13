import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly errorMessages: Locator;
  readonly registerLink: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput    = page.getByPlaceholder('Email');
    this.passwordInput = page.getByPlaceholder('Password');
    this.signInButton  = page.getByRole('button', { name: 'Sign in' });
    this.errorMessages = page.locator('.error-messages li');
    this.registerLink  = page.getByRole('link', { name: 'Need an account?' });
  }

  async goto(): Promise<void> {
    await super.goto('/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
    // Wait for SPA redirect away from /login; if login fails, URL stays and we fall through
    await this.page.waitForURL(url => !url.pathname.includes('/login'), { timeout: 8000 }).catch(() => {});
    await this.waitForPageLoad();
  }

  async getErrorMessages(): Promise<string[]> {
    await this.errorMessages.first().waitFor({ state: 'visible' });
    return this.errorMessages.allTextContents();
  }

  async clickRegisterLink(): Promise<void> {
    await this.registerLink.click();
  }
}
