import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import * as fs from "fs";
import * as path from "path";

test("accessibility scan - the-internet", async ({ page }) => {
  await page.goto("/accessibility_issues");

  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  if (accessibilityScanResults.violations.length > 0) {
    console.log("\n=== Accessibility violations found ===\n");
    accessibilityScanResults.violations.forEach((violation, index) => {
      console.log(`Bug #${index + 1}`);
      console.log(`Rule: ${violation.id}`);
      console.log(`Severity: ${violation.impact}`);
      console.log(
        `WCAG: ${violation.tags.filter((t) => t.startsWith("wcag")).join(", ")}`,
      );
      console.log(`Issue: ${violation.description}`);
      console.log(`Element: ${violation.nodes[0].html}`);
      console.log("---");
    });
  }
  // JSON report code goes HERE — outside the if block
  const reportDir = path.join(__dirname, "..", "reports");
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
  }
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const reportPath = path.join(
    reportDir,
    `accessibility-report-${timestamp}.json`,
  );
  fs.writeFileSync(
    reportPath,
    JSON.stringify(accessibilityScanResults.violations, null, 2),
  );
  console.log(`\nReport saved: ${reportPath}`);

  expect(accessibilityScanResults.violations).toHaveLength(0);
});

test("accessibility scan - homepage", async ({ page }) => {
  await page.goto("/");

  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  if (accessibilityScanResults.violations.length > 0) {
    console.log("\n=== HOMEPAGE VIOLATIONS ===\n");
    accessibilityScanResults.violations.forEach((violation, index) => {
      console.log(`Bug #${index + 1}`);
      console.log(`Rule:     ${violation.id}`);
      console.log(`Severity: ${violation.impact}`);
      console.log(`Element:  ${violation.nodes[0].html}`);
      console.log("---");
    });
  }

  expect(accessibilityScanResults.violations).toHaveLength(0);
});
