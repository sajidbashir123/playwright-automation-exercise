import { expect } from "@playwright/test";

export class HomePage {
  constructor(page) {
    this.page = page;
    this.signupLoginLink = page.getByRole("link", { name: "Signup / Login" });
    this.deleteAccountLink = page.getByRole("link", { name: "Delete Account" });
    this.logoutLink = page.getByRole("link", { name: "Logout" });
  }

  async open() {
    await this.page.goto("https://automationexercise.com");
    await expect(this.page).toHaveURL("https://automationexercise.com");
    await expect(this.page).toHaveTitle("Automation Exercise");
  }

  async goToSignupLogin() {
    await this.signupLoginLink.click();
  }

  async openSignupLoginPage() {
    await this.open();
    await this.goToSignupLogin();
  }

  async clickContinue() {
    await this.page.getByRole("link", { name: "Continue" }).click();
  }

  async expectLoggedInAs(name) {
    await expect(
      this.page.getByText(`Logged in as ${name}`, { exact: true }),
    ).toBeVisible();
  }

  async expectDeleteAccountVisible() {
    await expect(this.deleteAccountLink).toBeVisible();
  }

  async deleteAccount() {
    await this.deleteAccountLink.click();
  }

  async logout() {
    await this.logoutLink.click();
  }
}
