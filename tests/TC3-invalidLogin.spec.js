import { test } from "../fixture/baseTest";
import { loginUsers } from "../test-data/authData";

test("Invalid Login", async ({ homePage, authPage }) => {
  const invalidUser = loginUsers.invalidUser;

  await homePage.openSignupLoginPage();
  await authPage.loginUser(invalidUser.email, invalidUser.password);
  await authPage.expectInvalidLoginError();
});
