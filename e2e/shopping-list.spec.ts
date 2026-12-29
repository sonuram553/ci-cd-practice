import { expect, test } from '@playwright/test';

test('adding an item updates the list and the total', async ({ page }) => {
  await page.goto('./');
  await page.getByLabel('Item').fill('Milk');
  await page.getByLabel('Price').fill('60');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('listitem')).toHaveText('Milk × 1');
  await expect(page.locator('#total')).toHaveText('₹60');
});
