import type { Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto('https://playwright.dev/');
  }

  async clickGetStarted(): Promise<void> {
    await this.page.getByRole('link', { name: 'Get started' }).click();
  }
}
