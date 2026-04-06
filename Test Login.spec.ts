import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rdot.in/public/login');
  await page.getByRole('textbox', { name: 'Company Name' }).click();
  await page.getByRole('textbox', { name: 'Company Name' }).fill('SARAVANAn');
  await page.getByRole('textbox', { name: 'User Name' }).click();
  await page.getByRole('textbox', { name: 'User Name' }).fill('rsoft');
  await page.getByRole('textbox', { name: 'Enter Password' }).click();
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('RSoft!@3456');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('listitem').filter({ hasText: 'rsoft My Profile line_style' }).getByRole('link').click();
  await page.getByRole('link', { name: ' CRM Setting' }).click();
  await page.getByRole('button', { name: ' Other Settings' }).click();
  await page.getByRole('button', { name: ' Integration' }).click();
  await page.getByRole('button', { name: ' Log' }).click();
  await page.getByRole('button', { name: ' Studio' }).click();
  await page.getByRole('button', { name: ' User & Access Control' }).click();
  await page.getByRole('link', { name: 'list' }).click();
  await page.getByRole('link', { name: 'Contact_Mail Leads' }).click();
  await page.locator('[id="367990"]').click();
  await page.getByRole('button', { name: ' Send Whatsapp' }).click();
  await page.locator('#select2-providerList-container').click();
 
  await page.getByRole('combobox', { name: 'Select an option' }).first().click();
  await page.getByRole('treeitem', { name: 'MetaWhatApp (8031405791)' }).waitFor();
await page.getByRole('treeitem', { name: 'MetaWhatApp (8031405791)' }).click();

  await page.locator('#select2-myselects_phone-container').click();
  await page.locator('#select2-myselects_phone-container').click();
  await page.locator('#select2-myselects_phone-container').click();
  await page.locator('b').nth(1).click();
  await page.getByRole('treeitem', { name: 'Assigned To (User) Phone' }).click();
  await page.getByRole('treeitem', { name: 'Assigned To (User) Phone' }).click();
  await page.getByRole('treeitem', { name: 'test_template -' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
});
