import { test, expect } from '@playwright/test';
import { Assert } from 'node:assert';

test('test', async ({ page }) => {
  await page.goto('https://rdot.in/public/login');
  await page.getByRole('textbox', { name: 'Company Name' }).click();
  await page.getByRole()
  await page.getByRole('textbox', { name: 'Company Name' }).fill('SARAVANAn');
  await page.getByRole('textbox', { name: 'Company Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'User Name' }).fill('rsoft');
  await page.getByRole('textbox', { name: 'User Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('RSoft!@345');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('listitem').filter({ hasText: 'rsoft My Profile line_style' }).getByRole('link').click();
  await page.getByRole('link', { name: ' CRM Setting' }).click();
  await page.getByRole('button', { name: ' User & Access Control' }).click();
  await page.getByRole('link', { name: 'User', exact: true }).click();
  await page.getByRole('button', { name: ' Add User' }).click();
  await page.locator('input[name="name"]').click();
  await page.locator('input[name="name"]').fill('Ashok');
  await page.locator('input[name="email"]').click();
  await page.locator('input[name="email"]').fill('rsoft@gmail.com');
  await page.locator('input[name="users_firstname"]').click();
  await page.locator('input[name="users_firstname"]').fill('Three');
  await page.locator('#select2-selfield_2089-container').click();
  await page.getByRole('treeitem', { name: 'Web' }).click();
  await page.locator('#select2-selfield_10-container').click();
  await page.getByRole('treeitem', { name: 'Tester', exact: true }).click();
  await page.getByRole('textbox', { name: 'India India Standard Time (' }).click();
  await page.locator('.custom-checkbox').first().click();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.locator('input[name="name"]').click();
  await page.locator('input[name="name"]').fill('Ashok 2');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.locator('input[name="users_phonenumber"]').click();
  await page.locator('input[name="users_phonenumber"]').fill('98999889898');
  await page.locator('input[name="users_employeecode"]').click();
  await page.locator('input[name="users_employeecode"]').fill('595959696599');
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('User@123');
  await page.locator('#confirmpassword').click();
  await page.locator('#confirmpassword').fill('User@123');
  await page.getByRole('button', { name: 'Save' }).click();
  
});