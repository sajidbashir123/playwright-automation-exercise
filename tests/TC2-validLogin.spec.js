import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { AuthPage } from "../pages/AuthPage";

test("Valid Login", async ({ page }) => {
  const homePage = new HomePage(page);
  const authPage = new AuthPage(page);

  await homePage.open();
  await homePage.goToSignupLogin();
  await authPage.expectLoginFormVisible();
  await authPage.login("sajidbashir123@gmail.com", "Test#123");
  await homePage.expectLoggedInAs("Sajid Bashir");
});
