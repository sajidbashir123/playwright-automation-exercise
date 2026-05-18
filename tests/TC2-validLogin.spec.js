import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { AuthPage } from "../pages/AuthPage";
import { loginUsers } from "../test-data/authData";

test("Valid Login", async ({ page }) => {
  const homePage = new HomePage(page);
  const authPage = new AuthPage(page);
  const validUser = loginUsers.validUser;

  await homePage.openSignupLoginPage();
  await authPage.loginUser(validUser.email, validUser.password);
  await homePage.expectLoggedInAs(validUser.name);
});
