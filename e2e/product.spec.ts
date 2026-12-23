import { expect, test } from "./fixtures";

// Cache Components keeps visited routes in the DOM, hidden, so locators are limited to what is visible

test("shows the product and adds it to the cart", async ({ page }) => {
  await page.goto("/products/british-beef-mince");
  const panel = page.getByRole("region", { name: "British Beef Mince (10% Fat)" });
  await expect(panel.getByText("$18.50", { exact: true })).toBeVisible();
  await expect(page.getByText("Save 18%").first()).toBeVisible();
  await expect(page).toHaveTitle("British Beef Mince (10% Fat) | Farmart");

  await expect(panel.getByRole("button", { name: "Decrease quantity" })).toBeDisabled();
  await panel.getByRole("button", { name: "Increase quantity" }).click();
  await panel.getByRole("button", { name: "Add To Cart" }).click();
  await expect(panel.getByText("Added 2 to your cart")).toBeVisible();
  await expect(page.getByRole("status", { name: "Cart: 2 items, $37.00" })).toBeVisible();

  const heart = panel.getByRole("button", { name: /wishlist/ });
  await heart.click();
  await expect(heart).toHaveAttribute("aria-pressed", "true");
});

test("the cart survives a client-side move to a related product", async ({ page }) => {
  await page.goto("/products/british-beef-mince");
  await page.getByRole("region", { name: "British Beef Mince (10% Fat)" }).getByRole("button", { name: "Add To Cart" }).click();
  await page.getByRole("link", { name: "Blood Oranges, Sweet & Juicy" }).click();
  await expect(page).toHaveURL("/products/blood-oranges");
  await expect(page.getByRole("heading", { level: 1, name: "Blood Oranges, Sweet & Juicy" })).toBeVisible();
  await expect(page.getByRole("status", { name: "Cart: 1 items, $18.50" })).toBeVisible();
});

test("the breadcrumb goes home to the storefront", async ({ page }) => {
  await page.goto("/products/blood-oranges");
  await page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Home" }).click();
  await expect(page.locator("#saver-row .card")).toHaveCount(5);
});

test("an unknown slug is a real 404", async ({ page }) => {
  const response = await page.goto("/products/nope");
  expect(response?.status()).toBe(404);
});
