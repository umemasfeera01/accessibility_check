import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://app.yeetcommerce.com/settings/profile');
  
});