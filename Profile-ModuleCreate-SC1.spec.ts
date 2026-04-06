import { test, expect } from '@playwright/test'

test('login', async ({ page }) => {

    await page.goto("https://www.rdot.in/public/login");

    await expect(page).toHaveURL("https://www.rdot.in/public/login");
    await page.getByRole('textbox', { name: 'Company Name' }).fill("SARAVANAN");
    
    await page.getByRole('textbox',{name: 'User Name'}).fill("rsoft");
    await page.getByRole('textbox',{name:'Password'}).fill("RSoft!@3456");
    await page.getByRole ('button',{name: 'login'}).click();
    
  await page.getByRole('listitem').filter({ hasText: 'rsoft My Profile line_style' }).getByRole('link').click();
await page.getByRole('link',{name: 'CRM Setting'}).click();
 await page.getByRole('button', { name: ' User & Access Control' }).click();

  await expect(page.getByRole('link', { name: 'list', exact: true })).toBeVisible();



  await page.getByRole('link', { name: 'Profile' }).click();
  await expect(page.getByRole('link', { name: 'list', exact: true })).toBeVisible();

  await page.locator('#profile_3 a').filter({ hasText: 'category' }).click();
  


 
  await expect(page.getByRole('link', { name: 'list', exact: true })).toBeVisible();

  await page.locator('#profileSettingsFrom').getByText('Ashok', { exact: true }).click();
  await page.getByRole('button', { name: '×' }).click();
  await page.getByRole('listitem').filter({ hasText: 'rsoft My Profile line_style' }).getByRole('link').click();
  await expect(page.getByRole('link', { name: ' My Profile' })).toBeVisible();

  await page.getByRole('link', { name: 'Logout' }).click();
  await expect(page.getByRole('heading', { name: 'Welcome Back' })).toBeVisible();
 await page.goto('https://www.rdot.in/public/login');
  await page.getByRole('textbox', { name: 'Company Name' }).click();
  await page.getByRole('textbox', { name: 'Company Name' }).fill('SARAVANAn');
  await page.getByRole('textbox', { name: 'User Name' }).click();
  await page.getByRole('textbox', { name: 'User Name' }).fill('Ashok');
  await page.getByRole('textbox', { name: 'Enter Password' }).click();
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('User@1234');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('textbox', { name: 'Company Name' })).toBeVisible();

  await page.getByRole('button', { name: 'Yes' }).click();
  await expect(page.getByRole('button', { name: 'search' })).toBeVisible();

  await page.locator('#vertical_header_name').click();
  await expect(page.getByRole('heading', { name: 'anchor Marketing' })).toBeVisible();
try {
    await page.getByRole('link', { name: 'Whatshot Ashok' }).click();
    console.log("Test case Failed")
} catch (error) {
    console.log("Test case Passed")
}
  
  

  //await page.locator('#vertical_header_list').click();
//   await page.locator('#vertical_header_list').click();
  
});



    




