import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { AuthPage } from "../pages/AuthPage";
import { loginUsers } from "../test-data/authData";

test.beforeEach("Login before logout test", async ({ page }) => {
  const homePage = new HomePage(page);
  const authPage = new AuthPage(page);
  const validUser = loginUsers.validUser;

  await homePage.openSignupLoginPage();
  await authPage.loginUser(validUser.email, validUser.password);
  await homePage.expectLoggedInAs(validUser.name);
});

test("Logout User", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.logout();
  await expect(
    page.getByRole("link", { name: "Signup / Login" }),
  ).toBeVisible();
  await expect(page).toHaveURL("https://automationexercise.com/login");
});
