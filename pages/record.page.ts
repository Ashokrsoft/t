import { expect, type Locator, type Page } from '@playwright/test';

export type RecordDetails = {
  moduleName: string;
  assigneeName: string;
  recordName: string;
  locationName: string;
  numericValue: string;
  phoneNumber: string;
};

export class RecordPage {
  readonly page: Page;
  readonly marketingHeading: Locator;
  readonly listLink: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.marketingHeading = page.getByRole('heading', { name: /Marketing/i });
    this.listLink = page.getByRole('link', { name: 'list', exact: true });
    this.saveButton = page.getByRole('button', { name: /^Save$/i }).first();
  }

  async openModule(moduleName: string) {
    await this.listLink.click();
    await expect(this.marketingHeading).toBeVisible();
    await this.page.getByRole('link', { name: new RegExp(moduleName, 'i') }).click();
    //await expect(this.page.getByRole('row', { name: /Add Column/i })).toBeVisible();
  }

  async createRecord(details: RecordDetails) {
    const moduleKey = details.moduleName.toLowerCase();

    await this.page
      .getByRole('button', { name: new RegExp(`Add\\s+${this.escapeRegex(details.moduleName)}`, 'i') })
      .click();
    await expect(this.listLink).toBeVisible();

    await this.page.locator(`input[name="${moduleKey}_name"]`).fill(details.recordName);
    await this.selectDropdownOption('Rsoft employee software tester', details.assigneeName);
    await this.selectDropdownOption('Select An Option', details.locationName, this.page.locator('#select2-selfield_2293-container'));
    await this.page.locator(`input[name="${moduleKey}_number"]`).fill(details.numericValue);
    await this.page.locator(`input[name="${moduleKey}_phonenumber"]`).fill(details.phoneNumber);
    await this.saveButton.click();

    await expect(this.page.getByRole('tabpanel', { name: /Updates/i })).toBeVisible();
  }

  async verifyWorkflowTriggered(taskTitle: string) {
    await expect(
      this.page.getByText(new RegExp(`WhatsApp\\s+for\\s+${this.escapeRegex(taskTitle)}`, 'i')),
    ).toBeVisible();
  }

  private async selectDropdownOption(triggerText: string, optionName: string, trigger?: Locator) {
    const locator =
      trigger ??
      this.page.getByRole('textbox', { name: new RegExp(this.escapeRegex(triggerText), 'i') }).first();

    await locator.click();
    await this.page
      .getByRole('treeitem', { name: new RegExp(`^${this.escapeRegex(optionName)}$`, 'i') })
      .click();
   // await expect(
     // this.page.getByRole('combobox', { name: new RegExp(this.escapeRegex(optionName), 'i') }),
    //).toBeVisible();
  }

  private escapeRegex(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}
