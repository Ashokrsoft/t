import { expect, test } from '@playwright/test';
import { ChatsPage } from '../pages/chats.page';
import { LoginPage } from '../pages/login.page';
import { RecordPage } from '../pages/record.page';
import { SettingsPage } from '../pages/settings.page';
import { WorkflowPage } from '../pages/workflow.page';
import { captureNamedScreenshot } from '../utils/screenshot.util';

const credentials = {
  companyName: process.env.CRM_COMPANY_NAME ?? 'SARAVANAn',
  userName: process.env.CRM_USER_NAME ?? 'rsoft',
  password: process.env.CRM_PASSWORD ?? 'RSoft!@3456',
};

test.describe('WhatsApp Workflow Automation', () => {
  test('creates the workflow, triggers it, and verifies the chat entry', async ({ page }, testInfo) => {
    test.setTimeout(180_000);
    page.setDefaultTimeout(60_000);

    const uniqueId = Date.now().toString();
    const workflowName = `PW WhatsApp Workflow ${uniqueId}`;
    const whatsappTaskTitle = `AU Playwright ${uniqueId}`;
    const recordName = `PL ${uniqueId}`;
    const phoneNumber = `6374584951`;

    const loginPage = new LoginPage(page);
    const settingsPage = new SettingsPage(page);
    const workflowPage = new WorkflowPage(page);
    const recordPage = new RecordPage(page);
    const chatsPage = new ChatsPage(page);

    await test.step('Login using the existing Login page object', async () => {
      await loginPage.navigate();
      await expect(page.getByRole('heading', { name: 'Welcome Back' })).toBeVisible();
      await loginPage.login(credentials.companyName, credentials.userName, credentials.password);
      await loginPage.confirmAlreadyLoggedInIfShown();
      await settingsPage.waitForReady();
    }); 

    await test.step('Navigate to Settings and Workflow', async () => {
      await settingsPage.openWorkflowSettings();
     // await expect(page.getByRole('link', { name: /^Workflow$/i })).toBeVisible();
    });

    await test.step('Create a new WhatsApp workflow', async () => {
      await workflowPage.createWhatsAppWorkflow({
        moduleName: 'Saroo',   //Dynamic Module 
        workflowName,
        assigneeName: 'Ashok',
        whatsappTaskTitle,
        receiptPhoneBinding: ',Saroo/saroo_phonenumber',
        providerName: 'MetaWhatApp (8031406121)',
        templateIndex: 1,
      });

      await expect(page.getByRole('row', { name: new RegExp(workflowName, 'i') })).toBeVisible();
    });

    await test.step('Create a new record that triggers the workflow', async () => {
      await recordPage.openModule('Saroo');
      await recordPage.createRecord({
        moduleName: 'Saroo',
        assigneeName: 'Ashok',
        recordName,
        locationName: 'Madurai',
        numericValue: '1222',
        phoneNumber
      });

      await recordPage.verifyWorkflowTriggered(whatsappTaskTitle);
      await captureNamedScreenshot(page, testInfo, `saroo-record-${uniqueId}.png`);
    });

    await test.step('Verify the phone number appears in Chats', async () => {
      await page.getByRole('link', { name: 'list', exact: true }).click();
      await expect(page.getByRole('heading', { name: /Marketing/i })).toBeVisible();
      await chatsPage.openChatsModule();
      await chatsPage.searchPhoneNumber(phoneNumber);
      await chatsPage.verifyPhoneNumberPresentInList(phoneNumber);
      await captureNamedScreenshot(page, testInfo, `chat-search-${phoneNumber} Test Case pass.png`);
    });
  });
});
