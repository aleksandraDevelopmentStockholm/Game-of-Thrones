const { test } = require('./fixtures');
const { test: rawTest, expect } = require('@playwright/test');

test.describe('Home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('loads and displays character cards', async ({ page }) => {
    await expect(page.locator('img[alt="Daenerys Targaryen"]')).toBeVisible();
    const cards = page.locator('a[href^="/character/"]');
    await expect(cards).toHaveCount(6);
  });

  test('shows loading spinner initially', async ({ page }) => {
    await page.route('**/api/v2/Characters', async (route) => {
      await new Promise((r) => setTimeout(r, 2000));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: '[]',
      });
    });

    await page.goto('/');
    await expect(page.getByText('Loading characters...')).toBeVisible();
  });

  test('first 6 cards load eagerly, rest are lazy', async ({ page }) => {
    const eagerImages = page.locator('a[href^="/character/"] img[loading="eager"]');
    await expect(eagerImages).toHaveCount(6);
  });
});

rawTest.describe('Home page error state', () => {
  rawTest('shows error state on API failure', async ({ page }) => {
    await page.route('**/api/v2/Characters', (route) =>
      route.fulfill({ status: 500, contentType: 'text/plain', body: 'Server error' })
    );

    await page.goto('/');
    await expect(page.getByText('Failed to load characters')).toBeVisible({ timeout: 10000 });
  });
});
