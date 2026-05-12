import { test, expect } from "@playwright/test";

test("Valid Login", async ({ page }) => {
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
    .fill("sajidbashir123@gmail.com");
  await page.getByRole("button", { name: "signup" }).click();
  await expect(
    page.getByText("Email Address already exist!", { exact: true }),
  ).toBeVisible();
});
