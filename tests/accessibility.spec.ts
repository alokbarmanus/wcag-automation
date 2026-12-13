import {test, expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('accessibility scan - the-internet', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/accessibility_issues');
    const accessibilityScanResults = await new AxeBuilder({page}).analyze();
    expect(accessibilityScanResults.violations).toHaveLength(0);
});