import { test, expect } from "@playwright/test";
test("Verify Test Cases Page", async ({ page }) => {
  await page.goto("https://automationexercise.com");
  await expect(page).toHaveURL("https://automationexercise.com");
  await expect(page).toHaveTitle("Automation Exercise");
  await page.getByRole("link", { name: "Test Cases" }).first().click();
  await expect(page).toHaveURL("https://automationexercise.com/test_cases");
  await expect(page.locator('b:has-text("TEST CASES")')).toBeVisible();
});
