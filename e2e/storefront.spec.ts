import { expect, test } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  // Tabs are built once categories arrive, and their click handlers with them
  await expect(page.locator(".tabs button")).toHaveCount(14);
});

test("fills every row from the API", async ({ page }) => {
  await expect(page.locator("#categories a")).toHaveCount(8);
  await expect(page.locator("#brands a")).toHaveCount(4);
  await expect(page.locator("#saver-row .card")).toHaveCount(5);
  await expect(page.locator("#best-row .card")).toHaveCount(8);
  await expect(page.locator("#landing-row .card")).toHaveCount(9);
  await expect(page.locator("#promo h2")).toHaveText("20% SALE OFF");
  await expect(page.locator("#countdown")).toHaveText(/^\d{2}:\d{2}:\d{2}$/);
  await expect(page.locator("#results")).toBeHidden();
});

test("hero dots switch slides", async ({ page }) => {
  await page.getByRole("button", { name: "Slide 2" }).click();
  await expect(page.getByRole("heading", { name: "Fresh Fruit Delivered Every Morning" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Active Summer With Juice Milk 300ml" })).toBeHidden();
});

test("a tab filters only its own row", async ({ page }) => {
  const tabs = page.locator('.tabs[data-row="best-row"]');
  await tabs.getByRole("button", { name: "Pet Foods" }).click();
  await expect(page.locator("#best-row .name")).toHaveText(["Salmon Cat Food"]);
  await expect(page.locator("#landing-row .card")).toHaveCount(9);
  await tabs.getByRole("button", { name: "All" }).click();
  await expect(page.locator("#best-row .card")).toHaveCount(8);
});

test("search shows results that survive reload and back", async ({ page }) => {
  await page.getByRole("searchbox").fill("beef");
  await page.getByRole("button", { name: "Search" }).click();
  await expect(page).toHaveURL(/q=beef/);
  await expect(page.locator("#results-title")).toHaveText("Results for “beef”");
  await expect(page.locator("#results-row .card")).toHaveCount(2);

  await page.reload();
  await expect(page.locator("#results-row .card")).toHaveCount(2);
  await expect(page.getByRole("searchbox")).toHaveValue("beef");

  await page.goBack();
  await expect(page.locator("#results")).toBeHidden();
});

test("a category link lists that category", async ({ page }) => {
  await page.locator("#categories a", { hasText: "Pet Foods" }).click();
  await expect(page.locator("#results-title")).toHaveText("All products in Pet Foods");
  await expect(page.locator("#results-row .card")).toHaveCount(2);
});

test("a search with no match says so, and markup stays text", async ({ page }) => {
  await page.goto(`/?q=${encodeURIComponent("<img src=x onerror=alert(1)>")}`);
  await expect(page.locator("#results-row")).toHaveText("No products match your search.");
  await expect(page.locator("#results-title")).toContainText("<img src=x");
  await expect(page.locator("#results img")).toHaveCount(0);
});

test("quantity stops at 1, and Add To Cart updates the header", async ({ page }) => {
  const card = page.locator("#saver-row .card").first();
  await card.getByRole("button", { name: "Decrease quantity" }).click();
  await expect(card.locator("output")).toHaveText("1");
  await card.getByRole("button", { name: "Increase quantity" }).click();
  await expect(card.locator(".line-total")).toHaveText("Total: $78.00");
  await card.getByRole("button", { name: "Add To Cart" }).click();
  await expect(page.locator("#cart-count")).toHaveText("12");
  await expect(page.locator("#cart-total")).toHaveText("$3,568.59");
  await expect(card.locator("output")).toHaveText("1");
});

test("the heart toggles the wishlist count", async ({ page }) => {
  const heart = page.locator("#saver-row .heart").first();
  await heart.click();
  await expect(heart).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#wish-count")).toHaveText("1");
  await heart.click();
  await expect(page.locator("#wish-count")).toHaveText("0");
});

test("signup rejects mismatched passwords, then accepts matching ones", async ({ page }) => {
  await page.locator("#signup-email").fill("shopper@example.com");
  await page.locator("#signup-password").fill("password-1");
  await page.locator("#signup-confirm").fill("password-2");
  await page.getByRole("button", { name: "Register Now" }).click();
  await expect(page.locator("#signup-status")).toBeEmpty();
  await page.locator("#signup-confirm").fill("password-1");
  await page.getByRole("button", { name: "Register Now" }).click();
  await expect(page.locator("#signup-status")).toHaveText("Thanks! Your 15% off is on its way.");
});

test("a failed products request shows an error in the row", async ({ page }) => {
  await page.route("**/api/products?*", (route) => route.fulfill({ status: 500 }));
  await page.reload();
  await expect(page.locator("#best-row")).toHaveText("Couldn't load products. Please refresh the page.");
  await expect(page.locator("#saver-row .card")).toHaveCount(5);
});
