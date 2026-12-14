import { test, expect } from "@playwright/test";

test("form validation - inputs have accessible labels", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/accessibility_issues");

  console.log("\n=== FORM VALIDATION CHECK ===\n");

  // Check search input has a label
  const searchInput = page.locator("#search-input");
  const searchLabel =
    (await searchInput.getAttribute("aria-label")) ||
    (await searchInput.getAttribute("placeholder")) ||
    (await page.locator('label[for="search-input"]').count()) > 0
      ? "has label"
      : "";
  console.log(`Search input label: "${searchLabel}"`);
  expect(searchLabel.length).toBeGreaterThan(0);

  // Check select has a label
  const sizeSelect = page.locator("#size-select");
  const selectLabel =
    (await sizeSelect.getAttribute("aria-label")) ||
    (await sizeSelect.getAttribute("title")) ||
    (await page.locator('label[for="size-select"]').count()) > 0
      ? "has label"
      : "";
  console.log(`Size select label: "${selectLabel}"`);
  expect(selectLabel.length).toBeGreaterThan(0);
});
