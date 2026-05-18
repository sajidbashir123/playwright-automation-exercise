import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { AuthPage } from "../pages/AuthPage";
import { signupUsers } from "../test-data/authData";
import { generateRandomEmail } from "../utils/generateRandomEmail";

test("Register User", async ({ page }) => {
  const homePage = new HomePage(page);
  const authPage = new AuthPage(page);
  const newUser = signupUsers.newUser;
  const randomEmail = generateRandomEmail(newUser.name);

  await homePage.openSignupLoginPage();
  await authPage.signupUser(newUser.name, randomEmail);
  await authPage.fillAccountInformation(newUser.accountDetails);
  await authPage.createAccount();
  await authPage.expectAccountCreated();
  await homePage.clickContinue();
  await expect(page).toHaveURL("https://automationexercise.com");
  await homePage.expectLoggedInAs(newUser.name);
  await homePage.expectDeleteAccountVisible();
  await homePage.deleteAccount();
  await authPage.expectAccountDeleted();
  await homePage.clickContinue();
});
