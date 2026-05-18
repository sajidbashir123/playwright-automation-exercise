import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { AuthPage } from "../pages/AuthPage";

test("Invalid Login", async ({ page }) => {
  const homePage = new HomePage(page);
  const authPage = new AuthPage(page);

  await homePage.open();
  await homePage.goToSignupLogin();
  await authPage.expectLoginFormVisible();
  await authPage.login("sajid322@gmail.com", "Test#123");
  await authPage.expectInvalidLoginError();
});
