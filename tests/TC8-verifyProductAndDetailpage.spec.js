import { test, expect } from "@playwright/test";

test("Varifying the product and product detail page", async ({ page }) => {
  await page.goto("https://automationexercise.com");
  await expect(page).toHaveURL("https://automationexercise.com");
  await page.getByRole("link", { name: "Products" }).click();
  await expect(page).toHaveURL("https://automationexercise.com/products");
  await expect(
    page.getByRole("heading", { name: "All Products" }),
  ).toBeVisible();
  await page.locator("a").filter({ hasText: "View Product" }).first().click();
  await expect(page).toHaveURL("https://automationexercise.com/product_details/1");

  // Product name, category, price, availability, condition, and brand are visible.
  await expect(page.getByRole("heading", { name: "Blue Top" })).toBeVisible();
  await expect(
    page.getByText("Category: Women > Tops", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Rs. 500", { exact: true })).toBeVisible();
  await expect(page.getByText("Availability: In Stock")).toBeVisible();
  await expect(page.getByText("Condition: New")).toBeVisible();
  await expect(page.getByText("Brand: Polo")).toBeVisible();
});
