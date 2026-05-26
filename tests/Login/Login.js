import { expect } from '@playwright/test';
export class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.signIn = page.getByRole('link', { name: 'Sign in' });
    
    this.email = page.getByPlaceholder('Your email');
    this.password = page.getByPlaceholder('Your password');
    this.loginBtn = page.getByTestId('login-submit');
    this.navMenu = page.getByTestId('nav-menu');
    this.pageTitle = page.getByTestId('page-title');
  }

  async goto() {
    //await this.page.goto(process.env.URL);//calling from .env
    await this.page.goto('/');
  }

  async login(email, password) {
    await this.signIn.click();
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginBtn.click();
  }

  async verifyLoginSuccess() {
    await this.page.waitForURL('**/account');
      await expect(this.navMenu).toContainText('Jack Howe'); 
    await expect(this.pageTitle).toContainText('My account'); 
  }
}