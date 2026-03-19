const { test: base } = require('@playwright/test');
const { characters } = require('./mocks/characters');

const test = base.extend({
  page: async ({ page }, use) => {
    await page.route('**/api/v2/Characters/*', (route) => {
      const url = route.request().url();
      const id = Number(url.split('/').pop());
      const character = characters.find((c) => c.id === id);

      route.fulfill({
        status: character ? 200 : 404,
        contentType: 'application/json',
        body: JSON.stringify(character || { error: 'Not found' }),
      });
    });

    await page.route('**/api/v2/Characters', (route) => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(characters),
      });
    });

    await use(page);
  },
});

module.exports = { test };
