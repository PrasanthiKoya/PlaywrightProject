import { Page, Locator } from '@playwright/test';

export class LoginPage {
  private  page: Page;
  private usernameInput: Locator;
  private passwordInput: Locator
  private loginButton: Locator;
  constructor(page: Page) {
    this.page = page;
    this.usernameInput  = this.page.getByPlaceholder('Username');
    this.passwordInput = this.page.getByPlaceholder('Password');
    this.loginButton = this.page.getByRole('button', { name: 'login' }); 
  }
  
  async navigateToLogin() {
    await this.page.goto('https://www.saucedemo.com/');
    await this.page.getByRole('heading', { name: 'Swag Labs' }).isVisible();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}