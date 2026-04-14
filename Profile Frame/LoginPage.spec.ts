import { Page, expect } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) {}

    companyName = this.page.getByRole('textbox', { name: 'Company Name' });
    userName = this.page.getByRole('textbox', { name: 'User Name' });
    password = this.page.getByRole('textbox', { name: 'Password' });
    loginBtn = this.page.getByRole('button', { name: 'Login' });

    async navigate() {
        await this.page.goto('https://www.rdot.in/public/login');
    }

    async login(company: string, user: string, pass: string) {
        await this.companyName.fill(company);
        await this.userName.fill(user);
        await this.password.fill(pass);
        await this.loginBtn.click();
    }

}