import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('example with attachment', async ({ page }, testInfo) => {
  await page.goto('https://app.yeetcommerce.com/');

  const accessibilityScanResults = await new AxeBuilder({ page }).disableRules('button-name').analyze();

  await testInfo.attach('accessibility-scan-results', {
    body: JSON.stringify(accessibilityScanResults, null, 2),
    contentType: 'application/json'
  });

  expect(accessibilityScanResults.violations).toEqual([]);
});
await page.getByRole('button', { name: 'Authenticate' }).click();