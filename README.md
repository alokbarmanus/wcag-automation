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

```bash
# Install dependencies
npm install

# Run all tests
npx playwright test

# Run specific test file
npx playwright test tests/accessibility.spec.ts

# Run tests in headed mode (see browser)
npx playwright test --headed

# Run tests in specific browser only
npx playwright test --project=chromium

# View last test report
npx playwright show-report

# Install Playwright browsers
npx playwright install
```

## DevTools Console Commands

Open Chrome DevTools (F12) → Console tab → paste command → press Enter.

### Find Elements

| Purpose | Command |
|---|---|
| All focusable elements | `document.querySelectorAll('a, button, input, select, textarea, [tabindex]')` |
| All elements with tabindex | `document.querySelectorAll('[tabindex]')` |
| Elements removed from tab order | `document.querySelectorAll('[tabindex="-1"]')` |
| All images missing alt text | `document.querySelectorAll('img:not([alt])')` |
| Current focused element | `document.activeElement` |

### Find Violations

| Purpose | Command |
|---|---|
| Buttons with no text | `Array.from(document.querySelectorAll('button')).filter(b => !b.innerText.trim() && !b.getAttribute('aria-label'))` |
| Links with no text | `Array.from(document.querySelectorAll('a')).filter(a => !a.innerText.trim() && !a.getAttribute('aria-label'))` |
| Form inputs missing labels | `document.querySelectorAll('input:not([aria-label]):not([aria-labelledby]):not([id])')` |
| All heading levels | `Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).map(h => h.tagName + ': ' + h.innerText)` |

### Color / Contrast

| Purpose | Command |
|---|---|
| Get text color of element | `getComputedStyle(document.querySelector('#your-id')).color` |
| Get background color of element | `getComputedStyle(document.querySelector('#your-id')).backgroundColor` |
| Convert rgb to hex | `'#' + [R, G, B].map(x => x.toString(16).padStart(2, '0')).join('')` |

## Reference URLs

### WCAG Standards
- WCAG 2.1 Guidelines: https://www.w3.org/TR/WCAG21/
- WCAG 2.2 Guidelines: https://www.w3.org/TR/WCAG22/
- WCAG Quick Reference: https://www.w3.org/WAI/WCAG21/quickref/

### axe-core
- axe-core Rules List: https://dequeuniversity.com/rules/axe/
- axe-core GitHub: https://github.com/dequelabs/axe-core/blob/master/doc/rule-descriptions.md
- @axe-core/playwright: https://www.npmjs.com/package/@axe-core/playwright
- Deque Rule Details: https://dequeuniversity.com/rules/axe/4.14/[rule-id]
- WCAG Quick Reference: https://www.w3.org/WAI/WCAG22/quickref/?versions=2.1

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

```
wcag-automation/
- .github/workflows/         - GitHub Actions CI/CD pipeline
- node_modules/              - Installed dependencies (never edit)
- reports/                   - Generated JSON accessibility reports
- tests/
  - accessibility.spec.ts    - axe-core WCAG violation scan
  - keyboard-nav.spec.ts     - Keyboard navigation tests
  - screen-reader.spec.ts    - Accessible name quality checks
  - color-contrast.spec.ts   - Color contrast verification
  - focus-management.spec.ts - Focus visibility tests
  - form-validation.spec.ts  - Form error announcement tests
- .gitignore                 - Files excluded from Git
- package.json               - Project dependencies and scripts
- playwright.config.ts       - Playwright configuration
- tsconfig.json              - TypeScript configuration
- README.md                  - This file
```
