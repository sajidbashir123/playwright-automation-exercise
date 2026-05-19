import { test } from "../fixture/baseTest";
import { loginUsers } from "../test-data/authData";

test("Valid Login", async ({ homePage, authPage }) => {
  const validUser = loginUsers.validUser;

  await homePage.openSignupLoginPage();
  await authPage.loginUser(validUser.email, validUser.password);
  await homePage.expectLoggedInAs(validUser.name);
});
