import { Page } from "@playwright/test";

export default class OrganizationPage {
  constructor(page) {
    this.page = page;

    //locators
    this.Create_Organization_bn = "//button[text()='Create Organization']";
    this.organization_name = "#name";
    this.email = "#email";
    this.phone_number = "#phone";
    this.submit_bn = "//button[@type='submit']";
    this.close_bn = "//button[text()='Close']";
  }
  //actions
  async clickCreateOrganizationButton() {
    await this.page.click(this.Create_Organization_bn);
  }

  async enterOrganizationName(name) {
    await this.page.fill(this.organization_name, name);
  }

  async enterEmail(email) {
    await this.page.fill(this.email, email);
  }

  async enterPhoneNumber(phone) {
    await this.page.fill(this.phone_number, phone);
  }

  async clickSubmitButton() {
    await this.page.click(this.submit_bn);
  }

  async clickCloseButton() {
    await this.page.click(this.close_bn);
  }
}
