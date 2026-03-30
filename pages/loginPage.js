import { Page } from "@playwright/test";

export default class loginPage {
  constructor(page) {
    this.page = page;

    //locators
    this.username = "#username";
    this.password = "//input[@placeholder='Enter your password']";
    this.loginButton = "//button[@type='submit']";
  }
  //actions
  async gotoLoginPage() {
    await this.page.goto("https://bms.invictainnovations.com/signin");
  }

  async enterUsername(username) {
    await this.page.fill(this.username, username);
  }

  async enterPassword(password) {
    await this.page.fill(this.password, password);
  }

  async clickLoginButton() {
    await this.page.click(this.loginButton);
  }
}
