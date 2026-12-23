import { expect, test } from "./fixtures";

test("the design system dialog reports how it was closed", async ({ page }) => {
  await page.goto("/design");
  const open = page.getByRole("button", { name: "Open Dialog" });
  const result = page.getByText(/^Last result:/);

  await open.click();
  await page.getByRole("dialog").getByRole("button", { name: "Remove Item" }).click();
  await expect(result).toHaveText("Last result: confirm");

  await open.click();
  await page.keyboard.press("Escape");
  await expect(result).toHaveText("Last result: dismiss");

  await open.click();
  await page.getByRole("dialog").getByRole("button", { name: "Keep Item" }).click();
  await expect(result).toHaveText("Last result: cancel");
});

test("the flow overview shows every page node", async ({ page }) => {
  // Its previews include the CDN pages, so don't wait for them to load
  await page.goto("/flow", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".react-flow__node")).toHaveCount(6);
  await expect(page.locator(".react-flow__edge")).toHaveCount(4);
});

// These load their library from a CDN, so they need a network, and a slow download gets retried
test.describe("pages that load from a CDN", () => {
  test.describe.configure({ retries: 2 });

  test("the API docs render the spec", async ({ page }) => {
    await page.goto("/docs");
    await expect(page.locator(".opblock").first()).toBeVisible();
  });

  test("the ER diagram renders", async ({ page }) => {
    await page.goto("/mermaid.html");
    await expect(page.locator("svg[id^='mermaid']").first()).toBeVisible();
  });
});
