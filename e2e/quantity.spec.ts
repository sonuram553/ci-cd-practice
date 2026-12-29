import { expect, test } from '@playwright/test';

test('adding an item twice shows a quantity of two', async ({ page }) => {
  await page.goto('./');
  for (let i = 0; i < 2; i++) {
    await page.getByLabel('Item').fill('Bread');
    await page.getByLabel('Price').fill('45');
    await page.getByRole('button', { name: 'Add' }).click();
  }
  await expect(page.getByRole('listitem')).toHaveText('Bread × 2');
});
