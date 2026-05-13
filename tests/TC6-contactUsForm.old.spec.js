import { test, expect } from "@playwright/test";

test("Contact Us Form", async ({ page }) => {
  await page.goto("https://automationexercise.com");
  await expect(page).toHaveURL("https://automationexercise.com");
  await expect(page).toHaveTitle("Automation Exercise");
  await page.getByRole("link", { name: "Contact us" }).click();
  await expect(
    page.getByRole("heading", { name: "Get In Touch" }),
  ).toBeVisible();
  await page.getByRole("textbox", { name: "Name" }).fill("Sajid Bashir");
  await page
    .getByRole("textbox", { name: "Email", exact: true })
    .fill("sajidbashir123@gmail.com");
  await page.getByRole("textbox", { name: "Subject" }).fill("Test Subject");
  await page
    .getByRole("textbox", { name: "Your Message Here" })
    .fill("This is a test message for the contact us form.");
  await page
    .locator('[name="upload_file"]')
    .setInputFiles("testdata/sample.pdf");
  page.on("dialog", (dialog) => dialog.accept());
  await page.locator('[name="submit"]').click();
  await expect(page.locator("div.status.alert.alert-success")).toBeVisible();
  await expect(page.locator("div.status.alert.alert-success")).toContainText(
    "Success! Your details have been submitted successfully.",
  );
  await page.getByRole("link", { name: "Home" }).click();
  await expect(page).toHaveURL("https://automationexercise.com");
});
