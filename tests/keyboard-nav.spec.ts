import { test, expect } from "@playwright/test";

test("keyboard navigation - full tab order", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/accessibility_issues");

  // Tab 1 - Skip to content button
  await page.keyboard.press("Tab");
  await expect(page.locator("text=Skip to content")).toBeFocused();

  // Tab 2 - The Internet home link
  await page.keyboard.press("Tab");
  await expect(page.locator("a.home-link")).toBeFocused();

  // Tab 3 - Show the fixed page link
  await page.keyboard.press("Tab");
  await expect(page.locator("text=Show the fixed page")).toBeFocused();

  // Tab 4 - Search input
  await page.keyboard.press("Tab");
  await expect(page.locator("#search-input")).toBeFocused();

  // Tab 5 - Size select
  await page.keyboard.press("Tab");
  await expect(page.locator("#size-select")).toBeFocused();

  // Tab 6 - Icon button
  await page.keyboard.press("Tab");
  await expect(page.locator("#icon-button")).toBeFocused();

  // Tab 7 - Icon link
  await page.keyboard.press("Tab");
  await expect(page.locator("#icon-link")).toBeFocused();

  // Tab 8 - Div acting as button
  await page.keyboard.press("Tab");
  await expect(page.locator("#bad-role")).toBeFocused();

  // Tab 9 - Elemental Selenium link
  await page.keyboard.press("Tab");
  await expect(page.locator("text=Elemental Selenium")).toBeFocused();

  // Tab 10 - Sauce Labs link
  await page.keyboard.press("Tab");
  await expect(page.locator("text=Sauce Labs")).toBeFocused();
});

test("keyboard navigation - skip link and reverse", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/accessibility_issues");

  // Tab 1 - Skip to content - activate it
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");

  // Tab 2 - Show the fixed page link
  await page.keyboard.press("Tab");
  await expect(page.locator("text=Show the fixed page")).toBeFocused();

  // Tab 3 - Search input
  await page.keyboard.press("Tab");
  await expect(page.locator("#search-input")).toBeFocused();

  // Tab 4 - Size select
  await page.keyboard.press("Tab");
  await expect(page.locator("#size-select")).toBeFocused();

  // Tab 5 - Icon button
  await page.keyboard.press("Tab");
  await expect(page.locator("#icon-button")).toBeFocused();

  // Tab 6 - Icon link
  await page.keyboard.press("Tab");
  await expect(page.locator("#icon-link")).toBeFocused();

  // Shift+Tab - reverse back to icon button
  await page.keyboard.press("Shift+Tab");
  await expect(page.locator("#icon-button")).toBeFocused();

  // Shift+Tab - reverse back to size select
  await page.keyboard.press("Shift+Tab");
  await expect(page.locator("#size-select")).toBeFocused();

  // Shift+Tab - reverse back to search input
  await page.keyboard.press("Shift+Tab");
  await expect(page.locator("#search-input")).toBeFocused();

  // Tab forward again - verify no keyboard trap
  await page.keyboard.press("Tab");
  await expect(page.locator("#size-select")).toBeFocused();
});
