import { expect, type Locator, type Page } from '@playwright/test';

export type WorkflowConfig = {
  moduleName: string;
  workflowName: string;
  assigneeName: string;
  whatsappTaskTitle: string;
  receiptPhoneBinding: string;
  providerName: string;
  templateIndex?: number;
};

export class WorkflowPage {
  readonly page: Page;
  readonly listLink: Locator;
  readonly loadingOverlay: Locator;
  readonly createWorkflowButton: Locator;
  readonly nextButton: Locator;
  readonly addConditionButton: Locator;
  readonly addTodoButton: Locator;
  readonly saveButton: Locator;
  readonly submitButton: Locator;
  readonly whatsappHeading: Locator;
  readonly moduleSelect: Locator;
  readonly workflowSummaryInput: Locator;
  readonly whatsappTaskTitleInput: Locator;
  readonly receiptPhoneInput: Locator;
  readonly providerTemplateContainer: Locator;
  readonly providerResults: Locator;

  constructor(page: Page) {
    this.page = page;
    this.listLink = page.getByRole('link', { name: 'list', exact: true });
    this.loadingOverlay = page.locator('#livewireOverly');
    this.createWorkflowButton = page.getByRole('button', { name: /Creating Workflow/});
    this.nextButton = page.getByRole('button', { name: /^Next$/i });
    this.addConditionButton = page.locator("button[clonetype='and']");
    this.addTodoButton = page.getByRole('button', { name: /\+ Add To Do/i });
    this.saveButton = page.getByRole('button', { name: /^Save$/i });
    this.submitButton = page.getByRole('button', { name: /^Submit$/i });
    this.whatsappHeading = page.getByRole('heading', { name: /WhatsApp Template/i });
    this.moduleSelect = page.getByRole('textbox', { name: 'All' });
    this.workflowSummaryInput = page.locator('input[name="summary"]');
    this.whatsappTaskTitleInput = page.locator('input[name="whatsapptasktitle"]');
    this.receiptPhoneInput = page.locator('[name="receiptphone"]');
    this.providerTemplateContainer = page.locator('#select2-providerselectedtemplate-container');
    this.providerResults = page.locator('#select2-providerselectedtemplate-results li');
  }

  async waitForReady() {
    await expect(this.listLink).toBeVisible();
    await this.waitForOverlayToDisappear();
  }

  async createWhatsAppWorkflow(config: WorkflowConfig) {
    await this.waitForReady();
    await this.createWorkflowButton.click();
    await this.waitForReady();

    await this.selectModule(config.moduleName);
    await this.workflowSummaryInput.fill(config.workflowName);
    await this.nextButton.click();

    await this.waitForReady();
    await this.addConditionButton.click();
    await this.waitForOverlayToDisappear();
    await this.addAssignedToCondition(config.assigneeName);

    await this.nextButton.click();
    await this.waitForReady();
    await this.addWhatsAppTask(config);
    await this.saveButton.click();

    await this.toggleRowSwitch(config.whatsappTaskTitle);
    await this.submitButton.click();
    await this.waitForReady();
    await this.toggleRowSwitch(config.workflowName);
  }

  async selectModule(moduleName: string) {
    await this.moduleSelect.click();
    await this.page.getByRole('textbox').nth(5).fill(moduleName.slice(0, 3));
    await this.page
      .getByRole('treeitem', { name: new RegExp(`^${this.escapeRegex(moduleName)}$`, 'i') })
      .click();
    await expect(
      this.page.getByRole('combobox', { name: new RegExp(this.escapeRegex(moduleName), 'i') }),
    ).toBeVisible();
  }

  async addAssignedToCondition(assigneeName: string) {
    const selectOptionInput = this.page.getByRole('textbox', { name: 'Select an option', exact: true }).first();
    await selectOptionInput.click();
    await this.page.locator('input[type="search"]').last().fill('ass');
    await this.page.getByLabel('Saroo').getByRole('treeitem', { name: 'Assigned To' }).click();

    await selectOptionInput.click();
    await this.page.getByRole('treeitem', { name: /^Is$/ }).click();

    const assigneeCombobox = this.page.getByRole('textbox', { name: /employee/i }).first();
    await assigneeCombobox.click();
    await this.page.locator('input[type="search"]').last().fill(assigneeName.slice(0, 2));
    await this.page
      .getByRole('treeitem', { name: new RegExp(`^${this.escapeRegex(assigneeName)}$`, 'i') })
      .click();

    await expect(
      this.page.getByRole('row', {
        name: new RegExp(`Assigned To\\s+Is\\s+${this.escapeRegex(assigneeName)}`, 'i'),
      }),
    ).toBeVisible();
  }

  async addWhatsAppTask(config: WorkflowConfig) {
    await this.addTodoButton.click();
    await this.page.getByText('chat WhatsApp').click()
    await expect(this.whatsappHeading).toBeVisible();

    await this.whatsappTaskTitleInput.fill(config.whatsappTaskTitle);
    await this.receiptPhoneInput.fill(config.receiptPhoneBinding);
    await this.selectProvider(config.providerName);
    await this.selectTemplateByIndex(config.templateIndex ?? 1);
  }

  async selectProvider(providerName: string) {
    await this.providerTemplateContainer.click();
    await this.page
      .getByRole('treeitem', { name: new RegExp(this.escapeRegex(providerName), 'i') })
      .click();
    await expect(
      this.page.getByRole('combobox', { name: new RegExp(this.escapeRegex(providerName), 'i') }),
    ).toBeVisible();
  }

  async selectTemplateByIndex(index: number) {
    await this.providerTemplateContainer.click();
    await this.providerResults.nth(index).click();
  }

  async toggleRowSwitch(rowName: string) {
    const row = this.page.getByRole('row', { name: new RegExp(this.escapeRegex(rowName), 'i') });
    await expect(row).toBeVisible();

    const checkbox = row.locator('input[type="checkbox"]').first();
    const toggle = row.locator('span.switchery').first();

    if ((await checkbox.count()) > 0) {
      const checked = await checkbox.isChecked().catch(() => false);
      if (!checked) {
        await toggle.click();
      }
      await expect(checkbox).toBeChecked();
      return;
    }

    await toggle.waitFor({ state: 'visible' });
    await toggle.click();
  }

  async waitForOverlayToDisappear() {
    await this.loadingOverlay.waitFor({ state: 'hidden' }).catch(() => undefined);
  }

  private escapeRegex(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}
