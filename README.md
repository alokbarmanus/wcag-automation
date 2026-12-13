# WCAG Automation Suite

Automated accessibility testing framework built with Playwright and axe-core.
Scans web pages for WCAG 2.1 AA violations and generates detailed reports.

## Purpose

- Detect accessibility violations automatically in CI/CD pipeline
- Support manual accessibility testing with automated baseline
- Ensure WCAG 2.1 AA compliance across all application pages

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| Node.js | v25.8.1 | Runtime environment |
| Playwright | Latest | Browser automation |
| axe-core | Latest | WCAG rules engine |
| @axe-core/playwright | Latest | axe-core + Playwright integration |
| TypeScript | Latest | Programming language |
| GitHub Actions | - | CI/CD pipeline |

## Important Commands

### Install dependencies
npm install

### Run all tests
npx playwright test

### Run specific test file
npx playwright test tests/accessibility.spec.ts

### Run tests in headed mode (see browser)
npx playwright test --headed

### Run tests in specific browser only
npx playwright test --project=chromium

### View last test report
npx playwright show-report

### Install Playwright browsers
npx playwright install

## Reference URLs

### WCAG Standards
- WCAG 2.1 Guidelines: https://www.w3.org/TR/WCAG21/
- WCAG 2.2 Guidelines: https://www.w3.org/TR/WCAG22/
- WCAG Quick Reference: https://www.w3.org/WAI/WCAG21/quickref/

### axe-core
- axe-core Rules List: https://dequeuniversity.com/rules/axe/
- axe-core GitHub: https://github.com/dequelabs/axe-core/blob/master/doc/rule-descriptions.md
- @axe-core/playwright: https://www.npmjs.com/package/@axe-core/playwright

### Testing Tools
- WAVE Tool: https://wave.webaim.org/
- WebAIM Contrast Checker: https://webaim.org/resources/contrastchecker/
- Lighthouse: Built into Chrome DevTools (F12)
- axe DevTools: Chrome Extension

### Practice Sites
- the-internet Accessibility Issues: https://the-internet.herokuapp.com/accessibility_issues
- the-internet Fixed Page: https://the-internet.herokuapp.com/accessibility_issues?fixed=true

### Playwright
- Playwright Docs: https://playwright.dev/
- Playwright Test API: https://playwright.dev/docs/api/class-test

## Folder Structure

wcag-automation/
- .github/workflows/         - GitHub Actions CI/CD pipeline
- node_modules/              - Installed dependencies (never edit)
- tests/
  - accessibility.spec.ts    - Accessibility test files
- .gitignore                 - Files excluded from Git
- package.json               - Project dependencies and scripts
- playwright.config.ts       - Playwright configuration
- tsconfig.json              - TypeScript configuration
- README.md                  - This file

