const { test } = require('./fixtures');
const { expect } = require('@playwright/test');

test.describe('Character detail page', () => {
  test('navigates to character detail from card click', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('a[href^="/character/"]');

    await page.locator('a[href="/character/0"]').click();
    await expect(page).toHaveURL('/character/0');
    await expect(page.getByText('Daenerys Targaryen')).toBeVisible();
  });

  test('displays character info', async ({ page }) => {
    await page.goto('/character/0');

    await expect(page.getByText('Daenerys')).toBeVisible();
    await expect(page.getByText('Mother of Dragons')).toBeVisible();
    await expect(page.getByText('House Targaryen')).toBeVisible();
  });

  test('shows family members carousel', async ({ page }) => {
    // Arya Stark (id:2) — should show other House Stark members (Jon Snow, Sansa Stark)
    await page.goto('/character/2');

    await expect(page.getByRole('heading', { name: 'Arya Stark' })).toBeVisible();
    // Wait for the family members query to resolve
    const familyCard = page.locator('img[alt="Sansa Stark"]');
    await expect(familyCard).toBeVisible({ timeout: 10000 });
  });

  test('back link returns to home', async ({ page }) => {
    await page.goto('/character/0');

    await page.getByText('Back to all characters').click();
    await expect(page).toHaveURL('/');
  });
});
