import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { AuthPage } from "../pages/AuthPage";

test("Register User", async ({ page }) => {
  const homePage = new HomePage(page);
  const authPage = new AuthPage(page);

  await homePage.open();
  await homePage.goToSignupLogin();
  await authPage.expectSignupFormVisible();
  await authPage.signup("Sajid Bashir", "sajidtuxy3ti2@gmail.com");
  await authPage.fillAccountInformation({
    title: "Mr.",
    name: "Sajid Bashir",
    password: "Test#123",
    day: "10",
    month: "1",
    year: "1996",
    newsletter: true,
    specialOffers: true,
    firstName: "Sajid",
    lastName: "Bashir",
    company: "Automation Exercise",
    address1: "Johar Town",
    address2: "Lahore",
    country: "United States",
    state: "New York",
    city: "New York",
    zipcode: "10001",
    mobileNumber: "1234567890",
  });
  await authPage.createAccount();
  await authPage.expectAccountCreated();
  await homePage.clickContinue();
  await expect(page).toHaveURL("https://automationexercise.com");
  await homePage.expectLoggedInAs("Sajid Bashir");
  await homePage.expectDeleteAccountVisible();
  await homePage.deleteAccount();
  await authPage.expectAccountDeleted();
  await homePage.clickContinue();
});
