const { test } = require('./fixtures');
const { expect } = require('@playwright/test');

test.describe('Search', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('a[href^="/character/"]');
  });

  test('filters characters by family name', async ({ page }) => {
    await page.fill('#character-search', 'Stark');

    const cards = page.locator('a[href^="/character/"]');
    await expect(cards).toHaveCount(3);
  });

  test('shows suggestions dropdown on typing', async ({ page }) => {
    await page.fill('#character-search', 'Lan');

    const suggestions = page.locator('[role="listbox"] [role="option"]');
    await expect(suggestions).toHaveCount(1);
    await expect(suggestions.first()).toHaveText('House Lannister');
  });

  test('selects a suggestion with click', async ({ page }) => {
    await page.fill('#character-search', 'Lann');

    const suggestion = page.locator('[role="listbox"] [role="option"]').first();
    await expect(suggestion).toBeVisible();
    await expect(suggestion).toHaveText('House Lannister');

    await suggestion.dispatchEvent('mousedown');

    await expect(page.locator('#character-search')).toHaveValue('House Lannister');
    const cards = page.locator('a[href^="/character/"]');
    await expect(cards).toHaveCount(2);
  });

  test('navigates suggestions with keyboard', async ({ page }) => {
    await page.fill('#character-search', 'House');

    await page.keyboard.press('ArrowDown');
    const active = page.locator('[role="option"][aria-selected="true"]');
    await expect(active).toHaveCount(1);

    await page.keyboard.press('Enter');
    const value = await page.locator('#character-search').inputValue();
    expect(value).toContain('House');
  });

  test('dismisses suggestions on Escape', async ({ page }) => {
    await page.fill('#character-search', 'Stark');
    await expect(page.locator('[role="listbox"]')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.locator('#character-search')).toHaveValue('');
    await expect(page.locator('[role="listbox"]')).not.toBeVisible();
  });

  test('clearing search shows all characters', async ({ page }) => {
    await page.fill('#character-search', 'Stark');
    await expect(page.locator('a[href^="/character/"]')).toHaveCount(3);

    await page.fill('#character-search', '');
    await expect(page.locator('a[href^="/character/"]')).toHaveCount(6);
  });

  test('no results for non-existent family', async ({ page }) => {
    await page.fill('#character-search', 'Greyjoy');
    await expect(page.locator('a[href^="/character/"]')).toHaveCount(0);
  });
});
