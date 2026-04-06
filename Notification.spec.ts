import { expect, test } from '@playwright/test';

import { LoginPage, LoginPage } from '../pages/login.page';
import { RecordPage } from '../pages/record.page';
import { SettingsPage } from '../pages/settings.page';
import { WorkflowPage } from '../pages/workflow.page';
import { captureNamedScreenshot } from '../utils/screenshot.util';

const credentials = {
  companyName: process.env.CRM_COMPANY_NAME ?? 'SARAVANAn',
  userName: process.env.CRM_USER_NAME ?? 'rsoft',
  password: process.env.CRM_PASSWORD ?? 'RSoft!@3456',
};
test.describe('Notification Workflow Automation', () => {
  test('creates the workflow, triggers it, and verifies the chat entry', async ({ page }, testInfo) => {
    test.setTimeout(180_000);
    page.setDefaultTimeout(60_000);

    const LoginPage = new LoginPage(page);


  });