import { test, expect } from '@playwright/test';

test('a user adds a product with the form and sees it in the list', async ({ page, request }) => {
  const name = `E2E Oranges ${Date.now()}`;

  // Open the add form and fill it in
  await page.goto('/products/new');
  await expect(page.getByRole('heading', { name: 'Add a product' })).toBeVisible();

  await page.getByLabel('Name', { exact: true }).fill(name);
  await page.getByLabel('Category').selectOption('Dairy');
  await page.getByLabel('Quantity').fill('12');
  await page.getByLabel('Price').fill('3');
  await page.getByRole('button', { name: 'Save' }).click();

  // Saving should take us to the new product's page
  await expect(page).toHaveURL(/\/products\/\d+$/);
  const id = page.url().split('/').pop();

  try {
    // The new product should now appear in the list
    await page.goto('/');
    await expect(page.getByRole('link', { name })).toBeVisible();
  } finally {
    // Clean up so test rows don't pile up in the database
    await request.delete(`/api/products/${id}`);
  }
});