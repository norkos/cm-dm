# Testing Agent for Unit Conversion Matching Game

An automated testing agent that plays and tests the unit conversion matching game using Playwright.

## Features

- ✅ Tests Beginners mode (8 questions)
- ✅ Tests Advanced mode (9 questions)
- ✅ Tests New Game button functionality
- ✅ Tests drag and drop interactions
- ✅ Validates question/answer matching
- ✅ Checks game completion modal
- ✅ Generates test reports

## Installation

```bash
cd testing-agent-chatgtp
npm install
```

## Prerequisites

1. The game must be running on `http://localhost:5173/`
2. Start the game dev server:
   ```bash
   cd ../cursor-app
   npm run dev
   ```

## Usage

### Run all tests
```bash
npm test
# or
npm run test:all
```

### Test only Beginners mode
```bash
npm run test:beginners
```

### Test only Advanced mode
```bash
npm run test:advanced
```

## How It Works

The testing agent:
1. Launches a browser (visible by default for debugging)
2. Navigates to the game URL
3. Interacts with the game UI:
   - Clicks difficulty buttons
   - Clicks question and answer cards
   - Tests drag and drop functionality
   - Verifies matches and game completion
4. Generates a test report

## Configuration

You can modify these settings in `index.js`:

- `GAME_URL`: Change the game URL (default: `http://localhost:5173/`)
- `DELAY_BETWEEN_ACTIONS`: Adjust delay between actions (default: 500ms)
- `headless`: Set to `true` in `chromium.launch()` for headless mode
- `slowMo`: Adjust animation speed (default: 300ms)

## Test Output

The agent prints:
- Test progress in real-time
- Number of questions/answers found
- Match success/failure
- Final test results summary

## Notes

- The browser window will be visible by default (set `headless: false`)
- Tests may take a few minutes to complete
- Some tests may show warnings if correct answers aren't found (this is expected behavior)
