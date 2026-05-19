import { test } from "../fixture/baseTest";
import { signupUsers } from "../test-data/authData";

test("Valid Login", async ({ homePage, authPage }) => {
  const existingUser = signupUsers.existingUser;

  await homePage.openSignupLoginPage();
  await authPage.signupUser(existingUser.name, existingUser.email);
  await authPage.expectExistingEmailError();
});
