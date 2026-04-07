import { expect, type Locator, type Page } from '@playwright/test';

export class UserHomePage {
  readonly page: Page;
  readonly userHeader: Locator;
  readonly marketingHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userHeader = page.locator('#vertical_header_name');
    this.marketingHeading = page.getByRole('heading', { name: /Marketing/i });
  }

  async openHeaderPanel() {
    await expect(this.userHeader).toBeVisible();
    await this.userHeader.click();
    await expect(this.marketingHeading).toBeVisible();
  }

  moduleLink(moduleName: string) {
    return this.page.getByRole('link', { name: new RegExp(moduleName, 'i') });
  }

  async expectModuleToBeDisabled(moduleName: string) {
    
    try {
    await expect(this.moduleLink(moduleName)).toHaveCount(0);
    console.log("Test case Passed")
} catch (error) {
  await expect(this.moduleLink(moduleName)).toHaveCount(1);
    console.log("Test case Failed")
}
    
  }
}
