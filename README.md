# Game of Thrones Family Inspector

A React app for exploring Game of Thrones characters and their family connections, powered by the [ThronesAPI](https://thronesapi.com/).

## Tech Stack

- **React 19** — UI framework
- **React Router 7** — client-side routing
- **TanStack React Query 5** — data fetching and caching
- **Fuse.js** — fuzzy search for filtering characters by family
- **Embla Carousel** — family members carousel on the detail page
- **Font Awesome** — icons
- **CSS Modules** — scoped component styling
- **Playwright** — end-to-end testing

## Prerequisites

- Node.js >= 18
- npm

## Getting Started

```bash
npm install
npm start
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the development server |
| `npm run build` | Build for production |
| `npm test` | Run Playwright e2e tests |

## Production Build

```bash
npm run build
```

This creates an optimized bundle in the `build/` folder with minified JS/CSS and hashed filenames for cache busting.

To preview the production build locally:

```bash
npx serve -s build
```

The `-s` flag enables SPA fallback so client-side routing works correctly.

## Running Tests

Tests use Playwright with mocked API responses. The test suite automatically starts the dev server if it isn't already running.

```bash
# Install Playwright browsers (first time only)
npx playwright install

# Run all tests
npm test

# Run a specific test file
npx playwright test e2e/search.spec.js

# Run tests with UI mode
npx playwright test --ui
```

## Project Structure

```
src/
  components/
    Search.jsx            # Fuzzy search combobox with suggestions
    ui/
      Card.jsx            # Character card (grid + carousel)
      CardLayout.jsx      # Responsive card grid
      Carousel.jsx        # Embla-based carousel
      ErrorBoundary.jsx   # React error boundary
      Spinner.jsx         # Loading spinner
  constants/
    apiRoutes.js          # API base URL and fetch functions
  pages/
    Home.jsx              # Main character list with search
    CharacterDetail.jsx   # Character detail + family carousel
  utils/
    stripHouse.js         # Strips "House " prefix for fuzzy matching
  App.js                  # Root layout with skip link
  index.js                # Router and query client setup
  index.css               # Global styles and CSS variables
e2e/
  fixtures.js             # Playwright fixture with API mocking
  mocks/characters.js     # Mock character data
  home.spec.js            # Home page tests
  character-detail.spec.js# Detail page tests
  search.spec.js          # Search and filtering tests
```

## API

The app fetches data from [ThronesAPI](https://thronesapi.com/). The base URL can be overridden with the `REACT_APP_API_URL` environment variable.

| Endpoint | Description |
|----------|-------------|
| `GET /api/v2/Characters` | List all characters |
| `GET /api/v2/Characters/:id` | Get a single character |
