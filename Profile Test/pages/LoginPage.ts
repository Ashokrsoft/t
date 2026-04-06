import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly companyNameInput: Locator;
  readonly userNameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly alreadyLoggedInButton: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.companyNameInput = page.getByRole('textbox', { name: 'Company Name' });
    this.userNameInput = page.getByRole('textbox', { name: 'User Name' });
    this.passwordInput = page
      .getByRole('textbox', { name: 'Password' })
      .or(page.getByRole('textbox', { name: 'Enter Password' }));
    this.loginButton = page
      .getByRole('button', { name: /login/i })
      .first();
    this.alreadyLoggedInButton = page.getByRole('button', { name: 'Yes' });
    this.searchButton = page.getByRole('button', { name: 'search' });
  }

  async navigate() {
    await this.page.goto('https://www.rdot.in/public/login');
    await expect(this.page).toHaveURL('https://www.rdot.in/public/login');
  }

  async login(companyName: string, userName: string, password: string) {
    await this.companyNameInput.fill(companyName);
    await this.userNameInput.fill(userName);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async confirmAlreadyLoggedInIfShown() {
    if (await this.alreadyLoggedInButton.isVisible({ timeout: 3000 }).catch(() => false)) {
      await this.alreadyLoggedInButton.click();
      await expect(this.searchButton).toBeVisible();
    }
  }
}
