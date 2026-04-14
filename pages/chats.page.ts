import { expect, type Locator, type Page } from '@playwright/test';

export class ChatsPage {
  readonly page: Page;
  readonly marketingHeading: Locator;
  readonly chatsLink: Locator;
  readonly searchPanel: Locator;
  readonly chatResultsContainer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.marketingHeading = page.getByRole('link', { name: 'Rate_Review Chats' });
this.chatsLink = page.getByRole('link', { name: 'Chat chevron_right' });
    this.searchPanel = page.locator('input[name="chats_to"]');
    this.chatResultsContainer = page.locator('table, .table-responsive, .chat-list, .tab-content');
  }

  async openChatsModule() {
    await this.marketingHeading.click();
    //await expect(this.marketingHeading).toBeVisible();
    await this.chatsLink.click();
    //await expect(this.searchPanel).toBeVisible();
  }

  async searchPhoneNumber(phoneNumber: string) {
    await this.searchPanel.fill(phoneNumber);
    await this.searchPanel.press('Enter');
  //  await expect(this.chatResultsContainer).toBeVisible();
  }

  async verifyPhoneNumberPresentInList(phoneNumber: string) {
    const phoneLink = this.page
      .getByRole('link', { name: new RegExp(`^${this.escapeRegex(phoneNumber)}$`, 'i') })
      .first();

    await expect(phoneLink).toBeVisible();
  }

  private escapeRegex(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}
