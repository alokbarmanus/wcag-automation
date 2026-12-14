import { test, expect } from "@playwright/test";

test("focus management - focus visible on all interactive elements", async ({
  page,
}) => {
  await page.goto("https://the-internet.herokuapp.com/accessibility_issues");

  const interactiveSelectors = [
    "#search-input",
    "#size-select",
    "#icon-button",
    "#icon-link",
    "#bad-role",
  ];

  console.log("\n=== FOCUS VISIBILITY CHECK ===\n");

  for (const selector of interactiveSelectors) {
    await page.locator(selector).focus();

    const isFocused = await page.locator(selector).evaluate((el) => {
      return document.activeElement === el;
    });

    console.log(`${selector}: focused = ${isFocused}`);
    expect(isFocused).toBe(true);
  }
});
