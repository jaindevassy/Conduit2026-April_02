import { Page } from '@playwright/test';
import { NavBar } from './components/NavBar';

export class BasePage {
  readonly navBar: NavBar;

  constructor(protected readonly page: Page) {
    this.navBar = new NavBar(page);
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async goto(path: string): Promise<void> {
    await this.page.goto(path);
    await this.waitForPageLoad();
  }
}
