export class LoginPage {
  constructor(page) {
    this.page = page;
    this.userName = page.locator('#user-name');
    this.userPassword = page.locator('#password');
    this.loginButton = page.locator('#login-button');
  }

  async login(username, password) {
    await this.userName.fill(username);
    await this.userPassword.fill(password);
    await this.loginButton.click();
  }
}