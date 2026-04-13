import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegisterPage extends BasePage {
  readonly usernameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signUpButton: Locator;
  readonly errorMessages: Locator;
  readonly loginLink: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.emailInput    = page.getByPlaceholder('Email');
    this.passwordInput = page.getByPlaceholder('Password');
    this.signUpButton  = page.getByRole('button', { name: 'Sign up' });
    this.errorMessages = page.locator('.error-messages li');
    this.loginLink     = page.getByRole('link', { name: 'Have an account?' });
  }

  async goto(): Promise<void> {
    await super.goto('/register');
  }

  async register(username: string, email: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signUpButton.click();
    // Wait for SPA redirect away from /register; if registration fails, URL stays
    await this.page.waitForURL(url => !url.pathname.includes('/register'), { timeout: 8000 }).catch(() => {});
    await this.waitForPageLoad();
  }

  async getErrorMessages(): Promise<string[]> {
    await this.errorMessages.first().waitFor({ state: 'visible' });
    return this.errorMessages.allTextContents();
  }

  async clickLoginLink(): Promise<void> {
    await this.loginLink.click();
  }
}
