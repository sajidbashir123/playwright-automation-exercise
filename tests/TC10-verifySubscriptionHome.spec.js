import { test, expect } from "@playwright/test";

test("Verify Subscription in Home Page", async ({ page }) => {
  await page.goto("https://automationexercise.com");
  await expect(page).toHaveURL("https://automationexercise.com");
  await expect(page).toHaveTitle("Automation Exercise");
  await page
    .getByRole("textbox", { name: "Your email address" })
    .scrollIntoViewIfNeeded();
  await page
    .getByRole("textbox", { name: "Your email address" })
    .fill("sajidbashir123@gmail.com");
  await page.locator("#subscribe").click();
  await expect(page.locator(".alert-success.alert")).toContainText(
    "You have been successfully subscribed!",
  );
});
