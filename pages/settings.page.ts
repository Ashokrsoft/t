import { expect, type Locator, type Page } from '@playwright/test';

export class SettingsPage {
  readonly page: Page;
  readonly profileMenu: Locator;
  readonly myProfileLink: Locator;
  readonly crmSettingsLink: Locator;
  readonly otherSettingsButton: Locator;
  readonly workflowLink: Locator;
  readonly listLink: Locator;
  readonly loadingOverlay: Locator;

  constructor(page: Page) {
    this.page = page;
    this.profileMenu = page
      .getByRole('listitem')
      .filter({ hasText: /My Profile/i })
      .getByRole('link')
      .first();
    this.myProfileLink = page.getByRole('link', { name: /My Profile/i });
    this.crmSettingsLink = page.getByRole('link', { name: /CRM Setting/i });
    this.otherSettingsButton = page.getByRole('button', { name: /Other Settings/i });
    this.workflowLink = page.getByRole('link', { name: /^Workflow$/i });
    this.listLink = page.getByRole('link', { name: 'list', exact: true });
    this.loadingOverlay = page.locator('#livewireOverly');
  }

  async waitForReady() {
    await expect(this.listLink).toBeVisible();
    await this.waitForOverlayToDisappear();
  }

  async openWorkflowSettings() {
    await this.waitForReady();
    await this.profileMenu.click();
    await expect(this.myProfileLink).toBeVisible();
    await this.crmSettingsLink.click();
    await this.waitForReady();
    await this.otherSettingsButton.click();
    await this.workflowLink.click();
    await this.waitForReady();
  }

  async waitForOverlayToDisappear() {
    await this.loadingOverlay.waitFor({ state: 'hidden' }).catch(() => undefined);
  }
}
