const { test, expect } = require('@playwright/test');
const path = require('path');

const pageUrl = 'file://' + path.resolve(__dirname, '..', 'index.html');

test('Place Order button is disabled on load', async ({ page }) => {
  await page.goto(pageUrl);
  await expect(page.locator('#place-order-btn')).toBeDisabled();
});

test('Place Order button enables after selecting one item', async ({ page }) => {
  await page.goto(pageUrl);
  await page.locator('.menu-item').first().click();
  await expect(page.locator('#place-order-btn')).toBeEnabled();
});

test('Place Order button disables again when all items are deselected', async ({ page }) => {
  await page.goto(pageUrl);
  const item = page.locator('.menu-item').first();
  await item.click(); // select
  await item.click(); // deselect
  await expect(page.locator('#place-order-btn')).toBeDisabled();
});

test('Place Order button stays enabled with multiple items selected', async ({ page }) => {
  await page.goto(pageUrl);
  const items = page.locator('.menu-item');
  await items.nth(0).click();
  await items.nth(1).click();
  await items.nth(0).click(); // deselect first
  await expect(page.locator('#place-order-btn')).toBeEnabled();
});
