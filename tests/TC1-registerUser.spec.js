import { test, expect } from "@playwright/test";

test("Register User", async ({ page }) => {
  await page.goto("https://automationexercise.com");
  await expect(page).toHaveURL("https://automationexercise.com");
  await expect(page).toHaveTitle("Automation Exercise");
  await page.getByRole("link", { name: "Signup / Login" }).click();
  await expect(
    page.getByRole("heading", { name: "New User Signup!" }),
  ).toBeVisible();
  await page.getByRole("textbox", { name: "Name" }).fill("Sajid Bashir");
  await page
    .locator("input[data-qa='signup-email']")
    .fill("sajidtuxy3ti2@gmail.com");
  await page.getByRole("button", { name: "Signup" }).click();
  await page.getByRole("radio", { name: "Mr." }).check();

  await page
    .getByRole("textbox", { name: "Name *", exact: true })
    .fill("Sajid Bashir");
  await page.getByRole("textbox", { name: "Password *" }).fill("Test#123");
  await page.locator("#days").selectOption("10");
  await page.locator("#months").selectOption("1");
  await page.locator("#years").selectOption("1996");
  await page
    .getByRole("checkbox", { name: "Sign up for our newsletter!" })
    .check();
  await page
    .getByRole("checkbox", {
      name: "Receive special offers from our partners!",
    })
    .check();
  await page.getByRole("textbox", { name: "First name *" }).fill("Sajid");
  await page.getByRole("textbox", { name: "Last name *" }).fill("Bashir");
  await page.getByLabel("Company", { exact: true }).fill("Automation Exercise");
  await page.locator("#address1").fill("Johar Town");
  await page.getByRole("textbox", { name: "Address 2" }).fill("Lahore");
  await page.locator("#country").selectOption("United States");
  await page.getByRole("textbox", { name: "State *" }).fill("New York");
  await page.getByRole("textbox", { name: "City *" }).fill("New York");
  await page.locator("#zipcode").fill("10001");
  await page
    .getByRole("textbox", { name: "Mobile Number *" })
    .fill("1234567890");
  await page.getByRole("button", { name: "Create Account" }).click();
  await expect(page.getByText("Account Created!")).toBeVisible();
  await page.getByRole("link", { name: "Continue" }).click();
  await expect(page).toHaveURL("https://automationexercise.com");
  await expect(
    page.getByText("Logged in as Sajid Bashir", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Delete Account" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Delete Account" }).click();
  await expect(page.getByText("Account Deleted!")).toBeVisible();
  await page.getByRole("link", { name: "Continue" }).click();
});
