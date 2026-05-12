import { test, expect } from "@playwright/test";

test("Invalid Login", async ({ page }) => {
  await page.goto("https://automationexercise.com");
  await expect(page).toHaveURL("https://automationexercise.com");
  await expect(page).toHaveTitle("Automation Exercise");
  await page.getByRole("link", { name: "Signup / Login" }).click();
  await expect(
    page.getByRole("heading", { name: "Login to your account" }),
  ).toBeVisible();
  await page.locator("input[data-qa='login-email']").fill("sajid322@gmail.com");
  await page.locator("input[data-qa='login-password']").fill("Test#123");
  await page.getByRole("button", { name: "login" }).click();
  await expect(
    page.getByText("Your email or password is incorrect!"),
  ).toBeVisible();
});
