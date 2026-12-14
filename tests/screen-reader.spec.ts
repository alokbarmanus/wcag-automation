import { test, expect } from "@playwright/test";

test("screen reader - accessible name quality check", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/accessibility_issues");

  // Check all buttons have non-empty accessible names
  const buttons = page.getByRole("button");
  const buttonCount = await buttons.count();
  console.log(`\nButtons found: ${buttonCount}`);
  for (let i = 0; i < buttonCount; i++) {
    const name =
      (await buttons.nth(i).getAttribute("aria-label")) ||
      (await buttons.nth(i).innerText());
    console.log(`Button ${i + 1}: "${name}"`);
    expect(name.trim().length).toBeGreaterThan(0);
  }

  // Check all links have meaningful text
  const links = page.getByRole("link");
  const linkCount = await links.count();
  console.log(`\nLinks found: ${linkCount}`);
  for (let i = 0; i < linkCount; i++) {
    const name =
      (await links.nth(i).getAttribute("aria-label")) ||
      (await links.nth(i).innerText());
    console.log(`Link ${i + 1}: "${name}"`);
    expect(name.trim().length).toBeGreaterThan(0);
  }

  // Check all textboxes have accessible names
  const textboxes = page.getByRole("textbox");
  const textboxCount = await textboxes.count();
  console.log(`\nTextboxes found: ${textboxCount}`);
  for (let i = 0; i < textboxCount; i++) {
    const name =
      (await textboxes.nth(i).getAttribute("aria-label")) ||
      (await textboxes.nth(i).getAttribute("placeholder")) ||
      "";
    console.log(`Textbox ${i + 1}: "${name}"`);
    expect(name.trim().length).toBeGreaterThan(0);
  }

  // Check all comboboxes have accessible names
  const comboboxes = page.getByRole("combobox");
  const comboboxCount = await comboboxes.count();
  console.log(`\nComboboxes found: ${comboboxCount}`);
  for (let i = 0; i < comboboxCount; i++) {
    const name =
      (await comboboxes.nth(i).getAttribute("aria-label")) ||
      (await comboboxes.nth(i).getAttribute("title")) ||
      "";
    console.log(`Combobox ${i + 1}: "${name}"`);
    expect(name.trim().length).toBeGreaterThan(0);
  }
});
