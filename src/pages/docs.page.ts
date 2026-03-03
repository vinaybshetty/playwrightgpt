import { expect, type Page } from '@playwright/test';

export class DocsPage {
  constructor(private readonly page: Page) {}

  async expectIntroPage(): Promise<void> {
    await expect(this.page).toHaveURL(/.*docs\/intro/);
    await expect(this.page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  }
}
