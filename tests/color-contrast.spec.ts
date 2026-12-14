import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("color contrast - WCAG 1.4.3 compliance", async ({ page }) => {
  await page.goto("/accessibility_issues");

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2aa", "wcag21aa"])
    .withRules(["color-contrast"])
    .analyze();

  if (results.violations.length > 0) {
    console.log("\n=== COLOR CONTRAST VIOLATIONS ===\n");
    results.violations.forEach((violation, index) => {
      console.log(`Bug #${index + 1}`);
      console.log(`Rule:    ${violation.id}`);
      console.log(
        `WCAG:    ${violation.tags.filter((t) => t.startsWith("wcag")).join(", ")}`,
      );
      console.log(`Element: ${violation.nodes[0].html}`);
      console.log("---");
    });
  } else {
    console.log("\nNo contrast violations found.");
  }

  expect(results.violations).toHaveLength(0);
});

test("color contrast - homepage", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2aa", "wcag21aa"])
    .withRules(["color-contrast"])
    .analyze();
  expect(results.violations).toHaveLength(0);
});
