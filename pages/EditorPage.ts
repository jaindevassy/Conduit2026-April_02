import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class EditorPage extends BasePage {
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;
  readonly bodyInput: Locator;
  readonly tagsInput: Locator;
  readonly publishButton: Locator;
  readonly errorMessages: Locator;

  constructor(page: Page) {
    super(page);
    this.titleInput       = page.getByPlaceholder('Article Title');
    this.descriptionInput = page.getByPlaceholder("What's this article about?");
    this.bodyInput        = page.getByPlaceholder('Write your article (in markdown)');
    this.tagsInput        = page.getByPlaceholder('Enter tags');
    this.publishButton    = page.getByRole('button', { name: 'Publish Article' });
    this.errorMessages    = page.locator('.error-messages li');
  }

  async goto(): Promise<void> {
    await super.goto('/editor');
  }

  async gotoEdit(slug: string): Promise<void> {
    await super.goto(`/editor/${slug}`);
  }

  async fillForm(
    title: string,
    description: string,
    body: string,
    tags: string[] = []
  ): Promise<void> {
    await this.titleInput.fill(title);
    await this.descriptionInput.fill(description);
    await this.bodyInput.fill(body);
    for (const tag of tags) {
      await this.tagsInput.fill(tag);
      await this.page.keyboard.press('Enter');
    }
  }

  async publish(): Promise<void> {
    await this.publishButton.click();
    await this.waitForPageLoad();
  }

  async createArticle(
    title: string,
    description: string,
    body: string,
    tags: string[] = []
  ): Promise<void> {
    await this.fillForm(title, description, body, tags);
    await this.publish();
  }

  async getErrorMessages(): Promise<string[]> {
    await this.errorMessages.first().waitFor({ state: 'visible' });
    return this.errorMessages.allTextContents();
  }
}
