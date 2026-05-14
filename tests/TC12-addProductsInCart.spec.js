import { test, expect } from "@playwright/test";

test("Add Products in Cart", async ({ page }) => {
  await page.goto("https://automationexercise.com");
  await expect(page).toHaveURL("https://automationexercise.com");
  await expect(page).toHaveTitle("Automation Exercise");

  await page.getByRole("link", { name: "Products" }).click();
  await expect(page).toHaveURL("https://automationexercise.com/products");

  const productCards = page.locator(".features_items .product-image-wrapper");

  await productCards.nth(0).hover();
  await productCards.nth(0).locator("a.add-to-cart").last().click();
  await page.getByRole("button", { name: "Continue Shopping" }).click();

  await productCards.nth(1).hover();
  await productCards.nth(1).locator("a.add-to-cart").last().click();
  await page.getByRole("link", { name: "View Cart" }).click();

  await expect(page).toHaveURL("https://automationexercise.com/view_cart");

  const firstProduct = page.locator("#product-1");
  const secondProduct = page.locator("#product-2");

  await expect(firstProduct.locator(".cart_description a")).toContainText(
    "Blue Top",
  );
  await expect(firstProduct.locator(".cart_price p")).toContainText("Rs. 500");
  await expect(firstProduct.locator(".cart_quantity button")).toContainText("1");
  await expect(firstProduct.locator(".cart_total p")).toContainText("Rs. 500");

  await expect(secondProduct.locator(".cart_description a")).toContainText(
    "Men Tshirt",
  );
  await expect(secondProduct.locator(".cart_price p")).toContainText("Rs. 400");
  await expect(secondProduct.locator(".cart_quantity button")).toContainText("1");
  await expect(secondProduct.locator(".cart_total p")).toContainText("Rs. 400");
});
