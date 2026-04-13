import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export interface ProfileFields {
  imageUrl?: string;
  username?: string;
  bio?: string;
  email?: string;
  password?: string;
}

export class SettingsPage extends BasePage {
  readonly imageUrlInput: Locator;
  readonly usernameInput: Locator;
  readonly bioInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly updateButton: Locator;
  readonly logoutButton: Locator;
  readonly errorMessages: Locator;

  constructor(page: Page) {
    super(page);
    this.imageUrlInput = page.getByPlaceholder('URL of profile picture');
    this.usernameInput = page.getByPlaceholder('Username');
    this.bioInput      = page.getByPlaceholder('Short bio about you');
    this.emailInput    = page.getByPlaceholder('Email');
    this.passwordInput = page.getByPlaceholder('New Password');
    this.updateButton  = page.getByRole('button', { name: 'Update Settings' });
    this.logoutButton  = page.getByRole('button', { name: 'Or click here to logout.' });
    this.errorMessages = page.locator('.error-messages li');
  }

  async goto(): Promise<void> {
    await super.goto('/settings');
  }

  async updateProfile(fields: ProfileFields): Promise<void> {
    if (fields.imageUrl !== undefined) {
      await this.imageUrlInput.clear();
      await this.imageUrlInput.fill(fields.imageUrl);
    }
    if (fields.username !== undefined) {
      await this.usernameInput.clear();
      await this.usernameInput.fill(fields.username);
    }
    if (fields.bio !== undefined) {
      await this.bioInput.clear();
      await this.bioInput.fill(fields.bio);
    }
    if (fields.email !== undefined) {
      await this.emailInput.clear();
      await this.emailInput.fill(fields.email);
    }
    if (fields.password !== undefined) {
      await this.passwordInput.clear();
      await this.passwordInput.fill(fields.password);
    }
    await this.updateButton.click();
    await this.waitForPageLoad();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
    await this.waitForPageLoad();
  }

  async getErrorMessages(): Promise<string[]> {
    await this.errorMessages.first().waitFor({ state: 'visible' });
    return this.errorMessages.allTextContents();
  }
}
