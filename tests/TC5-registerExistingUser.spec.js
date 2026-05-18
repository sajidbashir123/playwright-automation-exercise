import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { AuthPage } from "../pages/AuthPage";

test("Valid Login", async ({ page }) => {
  const homePage = new HomePage(page);
  const authPage = new AuthPage(page);

  await homePage.openSignupLoginPage();
  await authPage.signupUser("Sajid Bashir", "sajidbashir123@gmail.com");
  await authPage.expectExistingEmailError();
});
