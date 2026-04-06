import { expect, type Locator, type Page } from '@playwright/test';

export class ProfileSettingsPage {
  readonly page: Page;
  readonly profileMenuToggle: Locator;
  readonly crmSettingLink: Locator;
  readonly userAccessControlButton: Locator;
  readonly profileLink: Locator;
  readonly listLink: Locator;
  readonly categoryLink: Locator;
  readonly profileSettingsForm: Locator;
  readonly closeButton: Locator;
  readonly myProfileLink: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.profileMenuToggle = page
      .getByRole('listitem')
      .filter({ hasText: /My Profile/i })
      .getByRole('link')
      .first();
    this.crmSettingLink = page.getByRole('link', { name: /CRM Setting/i });
    this.userAccessControlButton = page.getByRole('button', { name: /User\s*&\s*Access Control/i });
    this.profileLink = page.getByRole('link', { name: 'Profile' });
    this.listLink = page.getByRole('link', { name: 'list', exact: true });
    this.categoryLink = page.locator('#profile_3 a').filter({ hasText: 'category' });
    this.profileSettingsForm = page.locator('#profileSettingsFrom');
    this.closeButton = page.getByRole('button', { name: '×' });
    this.myProfileLink = page.getByRole('link', { name: /My Profile/i });
    this.logoutLink = page.getByRole('link', { name: /Logout/i });
  }

  async openProfileSettings() {
    await this.profileMenuToggle.click();
    await this.crmSettingLink.click();
    await this.userAccessControlButton.click();
    await expect(this.listLink).toBeVisible();
    await this.profileLink.click();
    await expect(this.listLink).toBeVisible();
  }

  async openUserCategory(userName: string) {
    await this.categoryLink.click();
    await expect(this.listLink).toBeVisible();
    await this.profileSettingsForm.getByText(userName, { exact: true }).click();
  }

  async closeUserSettings() {
    await this.closeButton.click();
  }

  async logout() {
    await this.profileMenuToggle.click();
    await expect(this.myProfileLink).toBeVisible();
    await this.logoutLink.click();
    await expect(this.page.getByRole('heading', { name: 'Welcome Back' })).toBeVisible();
  }
}
