import { expect } from "@playwright/test";

export class AuthPage {
  constructor(page) {
    this.page = page;
    this.loginHeading = page.getByRole("heading", {
      name: "Login to your account",
    });
    this.signupHeading = page.getByRole("heading", {
      name: "New User Signup!",
    });
    this.signupNameInput = page.getByRole("textbox", { name: "Name" });
    this.signupEmailInput = page.locator("input[data-qa='signup-email']");
    this.loginEmailInput = page.locator("input[data-qa='login-email']");
    this.loginPasswordInput = page.locator("input[data-qa='login-password']");
  }

  async expectLoginFormVisible() {
    await expect(this.loginHeading).toBeVisible();
  }

  async expectSignupFormVisible() {
    await expect(this.signupHeading).toBeVisible();
  }

  async signupUser(name, email) {
    await this.expectSignupFormVisible();
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.page.getByRole("button", { name: "Signup" }).click();
  }

  async loginUser(email, password) {
    await this.expectLoginFormVisible();
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.page.getByRole("button", { name: "login" }).click();
  }

  async fillAccountInformation(user) {
    await this.page.getByRole("radio", { name: user.title }).check();
    await this.page
      .getByRole("textbox", { name: "Name *", exact: true })
      .fill(user.name);
    await this.page.getByRole("textbox", { name: "Password *" }).fill(user.password);
    await this.page.locator("#days").selectOption(user.day);
    await this.page.locator("#months").selectOption(user.month);
    await this.page.locator("#years").selectOption(user.year);

    if (user.newsletter) {
      await this.page
        .getByRole("checkbox", { name: "Sign up for our newsletter!" })
        .check();
    }

    if (user.specialOffers) {
      await this.page
        .getByRole("checkbox", {
          name: "Receive special offers from our partners!",
        })
        .check();
    }

    await this.page.getByRole("textbox", { name: "First name *" }).fill(user.firstName);
    await this.page.getByRole("textbox", { name: "Last name *" }).fill(user.lastName);
    await this.page.getByLabel("Company", { exact: true }).fill(user.company);
    await this.page.locator("#address1").fill(user.address1);
    await this.page.getByRole("textbox", { name: "Address 2" }).fill(user.address2);
    await this.page.locator("#country").selectOption(user.country);
    await this.page.getByRole("textbox", { name: "State *" }).fill(user.state);
    await this.page.getByRole("textbox", { name: "City *" }).fill(user.city);
    await this.page.locator("#zipcode").fill(user.zipcode);
    await this.page
      .getByRole("textbox", { name: "Mobile Number *" })
      .fill(user.mobileNumber);
  }

  async createAccount() {
    await this.page.getByRole("button", { name: "Create Account" }).click();
  }

  async expectAccountCreated() {
    await expect(this.page.getByText("Account Created!")).toBeVisible();
  }

  async expectAccountDeleted() {
    await expect(this.page.getByText("Account Deleted!")).toBeVisible();
  }

  async expectExistingEmailError() {
    await expect(
      this.page.getByText("Email Address already exist!", { exact: true }),
    ).toBeVisible();
  }

  async expectInvalidLoginError() {
    await expect(
      this.page.getByText("Your email or password is incorrect!"),
    ).toBeVisible();
  }
}
