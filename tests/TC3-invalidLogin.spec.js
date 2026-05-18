import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { AuthPage } from "../pages/AuthPage";
import { loginUsers } from "../test-data/authData";

test("Invalid Login", async ({ page }) => {
  const homePage = new HomePage(page);
  const authPage = new AuthPage(page);
  const invalidUser = loginUsers.invalidUser;

  await homePage.openSignupLoginPage();
  await authPage.loginUser(invalidUser.email, invalidUser.password);
  await authPage.expectInvalidLoginError();
});
