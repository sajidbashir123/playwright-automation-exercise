import { test, expect } from "@playwright/test";

test("Varifying the product and product detail page", async ({ page }) => {
  await page.goto("https://automationexercise.com");
  await expect(page).toHaveURL("https://automationexercise.com");
  await expect(page).toHaveTitle("Automation Exercise");
  await page.getByRole("link", { name: "Products" }).click();
  await expect(page).toHaveURL("https://automationexercise.com/products");
  await expect(
    page.getByRole("heading", { name: "All Products" }),
  ).toBeVisible();
  await expect(
    page.locator("a").filter({ hasText: "View Product" }).first(),
  ).click();
  expect(page).toHaveURL("https://automationexercise.com/product_details/1");

  await expect(page.locator('b:has-text("PRODUCTS")')).toBeVisible();
  await page.getByRole("link", { name: "Product Details" }).first().click();
  await expect(page).toHaveURL(
    "https://automationexercise.com/product_details",
  );
  await expect(page.locator('b:has-text("PRODUCT DETAILS")')).toBeVisible();
  //product name, category, price, availability, condition, brand and product details are visible
  await expect(page.getByRole("heading", { name: "Blue Top" })).toBeVisible();
  await page.getByText("Category: Women > Tops", { exact: true }).toBeVisible();
  await page.getByText("Category: Women > Tops", { exact: true }).toBeVisible();
  await page.getByText("Availability:", { exact: true }).toBeVisible();
  await page.getByText("Condition:", { exact: true }).toBeVisible();
  await page.getByText("Brand:", { exact: true }).toBeVisible();
});
