import { test, expect } from "@playwright/test";

test("Verify Subscription in Cart Page", async ({ page }) => {
  await page.goto("https://automationexercise.com");
  await expect(page).toHaveURL("https://automationexercise.com");
  await expect(page).toHaveTitle("Automation Exercise");
  await page.getByRole("link", { name: "Cart" }).click();
  await expect(page).toHaveURL("https://automationexercise.com/view_cart");
  await page.getByText("Subscription", { exact: true }).scrollIntoViewIfNeeded();
  await expect(page.getByText("Subscription", { exact: true })).toBeVisible();
  await page
    .getByRole("textbox", { name: "Your email address" })
    .fill("sajidbashir123@gmail.com");
  await page.locator("#subscribe").click();
  await expect(page.locator(".alert-success.alert")).toContainText(
    "You have been successfully subscribed!",
  );
});
