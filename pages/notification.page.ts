import { expect, type Locator, type Page } from '@playwright/test';

export class NotificationPage {
  readonly page: Page;

  // Buttons / Navigation
  readonly addToDoButton: Locator;
  readonly notificationMenu: Locator;
  readonly notificationHeading: Locator;

  // Form fields
  readonly taskTitleInput: Locator;
  readonly firstDropdown: Locator;
  readonly secondDropdown: Locator;
  readonly templateTextarea: Locator;

  // Options
  readonly selectOptionTree: Locator;
  readonly assignedToTree: Locator;
  readonly moduleNameTree: Locator;

  // Actions
  readonly saveButton: Locator;
  readonly toggleSwitch: Locator;
  readonly savedRow: Locator;

  constructor(page: Page) {
    this.page = page;

    // Navigation
    this.addToDoButton = page.getByRole('button', { name: '+ Add To Do' });
    this.notificationMenu = page.getByText('notifications Notification');
    this.notificationHeading = page.getByRole('heading', { name: 'Notification' });

    // Form fields
    this.taskTitleInput = page.locator('input[name="notification_tasktitle"]');
    this.firstDropdown = page.locator('#select2-5mt5-container');
    this.secondDropdown = page.locator('#select2-mnsh-container');
    this.templateTextarea = page.locator('textarea[name="notificationtemp"]');

    // Tree options
    this.selectOptionTree = page.getByRole('treeitem', { name: 'Select an Option' });
    this.assignedToTree = page.getByRole('treeitem', { name: '(Products) Assigned To' });
    this.moduleNameTree = page.getByRole('treeitem', { name: '(Products) Module name' });

    // Actions
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.toggleSwitch = page.locator(
      '.row_124 > td:nth-child(7) > .action-container > .switchery.switchery-default'
    );

    this.savedRow = page.getByRole('row', {
      name: 'drag_indicator  2 06-04-2026'
    });
  }

  async openNotificationPage() {
    await this.addToDoButton.click();
    await this.notificationMenu.click();
    await expect(this.notificationHeading).toBeVisible();
  }

  async createNotification() {
    await this.taskTitleInput.fill('AU Notification');

    await this.firstDropdown.click();
    await expect(this.selectOptionTree).toBeVisible();
    await this.assignedToTree.click();

    await this.secondDropdown.click();
    await expect(this.selectOptionTree).toBeVisible();
    await this.assignedToTree.click();

    await this.moduleNameTree.click();
    await expect(
      this.page.getByRole('combobox', { name: '(Products) Module name' })
    ).toBeVisible();

    await this.templateTextarea.fill(
      '($rsoft_products_smownerid) ($rsoft_products_modulename)\nNotification Test'
    );

    await this.saveButton.click();
    await expect(this.savedRow).toBeVisible();
  }

  async enableNotificationToggle() {
    await this.toggleSwitch.click();
  }
}