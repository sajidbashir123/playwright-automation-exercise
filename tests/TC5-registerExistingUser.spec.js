import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { AuthPage } from "../pages/AuthPage";
import { signupUsers } from "../test-data/authData";

test("Valid Login", async ({ page }) => {
  const homePage = new HomePage(page);
  const authPage = new AuthPage(page);
  const existingUser = signupUsers.existingUser;

  await homePage.openSignupLoginPage();
  await authPage.signupUser(existingUser.name, existingUser.email);
  await authPage.expectExistingEmailError();
});
