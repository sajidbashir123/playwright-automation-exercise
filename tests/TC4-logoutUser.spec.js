import { test, expect } from "../fixture/baseTest";
import { loginUsers } from "../test-data/authData";

test.beforeEach("Login before logout test", async ({ homePage, authPage }) => {
  const validUser = loginUsers.validUser;

  await homePage.openSignupLoginPage();
  await authPage.loginUser(validUser.email, validUser.password);
  await homePage.expectLoggedInAs(validUser.name);
});

test("Logout User", async ({ page, homePage }) => {
  await homePage.logout();
  await expect(
    page.getByRole("link", { name: "Signup / Login" }),
  ).toBeVisible();
  await expect(page).toHaveURL("https://automationexercise.com/login");
});
