import { test } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { ProfileSettingsPage } from './pages/ProfileSettingsPage';
import { UserHomePage } from './pages/UserHomePage';

test.describe('Profile module access', () => {
  test('disable module for one user and verify it is not available after login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const profileSettingsPage = new ProfileSettingsPage(page);
    const userHomePage = new UserHomePage(page);

    const adminUser = {
      companyName: 'SARAVANAN',
      userName: 'rsoft',
      password: 'RSoft!@3456',
    };

    const restrictedUser = {
      companyName: 'SARAVANAn',
      userName: 'Ashok',
      password: 'User@1234',
    };

    const restrictedModuleName = 'Whatshot Ashok';

    await loginPage.navigate();
    await loginPage.login(adminUser.companyName, adminUser.userName, adminUser.password);

    await profileSettingsPage.openProfileSettings();
    await profileSettingsPage.openUserCategory(restrictedUser.userName);
    await profileSettingsPage.closeUserSettings();
    await profileSettingsPage.logout();

    await loginPage.navigate();
    await loginPage.login(
      restrictedUser.companyName,
      restrictedUser.userName,
      restrictedUser.password,
    );
    await loginPage.confirmAlreadyLoggedInIfShown();

    await userHomePage.openHeaderPanel();
    await userHomePage.expectModuleToBeDisabled(restrictedModuleName);
    
    
  });
});
