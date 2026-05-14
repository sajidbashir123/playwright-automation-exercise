import { test, expect } from "@playwright/test";

test("Search Product", async ({ page }) => {
  await page.goto("https://automationexercise.com");
  await expect(page).toHaveURL("https://automationexercise.com");
  await expect(
    page.getByRole("link", { name: "Website for automation practice" }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Products" }).click();
  await expect(page).toHaveURL("https://automationexercise.com/products");
  await expect(
    page.getByRole("heading", { name: "All Products" }),
  ).toBeVisible();

  await page.locator("#search_product").fill("Blue Top");
  await page.locator("#submit_search").click();

  await expect(page).toHaveURL(
    "https://automationexercise.com/products?search=Blue%20Top",
  );
  await expect(
    page.getByRole("heading", { name: "Searched Products" }),
  ).toBeVisible();

  const searchedProducts = page.locator(".features_items .productinfo p");
  await expect(searchedProducts.first()).toContainText("Blue Top");
});
