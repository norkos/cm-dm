# Unit Conversion Game

A fun, educational web application that teaches children how to convert between different metric units: millimeters (mm), centimeters (cm), decimeters (dm), meters (m), and kilometers (km).

## Features

- 🎮 Interactive matching game with 10 puzzles per round
- 🎯 Two difficulty levels (Easy and Hard)
- 🎨 Child-friendly UI with large click areas and high contrast
- 📊 Visual feedback with colored connections (green for correct, red for wrong)
- 🎨 Beautiful curved SVG lines connecting questions to answers
- 📱 Responsive design that works on different screen sizes

## Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## How to Play

1. **Select Difficulty**: Choose between Easy or Hard mode
2. **Match Questions to Answers**: 
   - Click on a question (left side) to select it
   - Click on an answer (right side) to connect it to the selected question
   - A curved line will appear connecting them
3. **Clear Matches**: Click "Clear Matches" to remove all connections
4. **Check Answers**: Click "Check Answers" to see your score
5. **New Round**: Click "New Round" to start a fresh set of puzzles

## Architecture

### Project Structure

```
src/
  game/
    types.ts          # TypeScript type definitions
    units.ts          # Unit conversion logic and formatting
    generator.ts      # Puzzle generation logic
  components/
    Board.tsx         # Main game board component
    LineOverlay.tsx   # SVG line rendering component
    MatchItem.tsx     # Individual question/answer item component
  App.tsx            # Main application component with game state
  main.tsx           # Application entry point
```

### Core Components

#### Game Logic (`src/game/`)

- **types.ts**: Defines all TypeScript interfaces and types
  - `Unit`: The five metric units (mm, cm, dm, m, km)
  - `Difficulty`: Easy or Hard mode
  - `Puzzle`: Question with correct answer
  - `AnswerOption`: Shuffled answer option for display

- **units.ts**: Handles unit conversions
  - Uses meters as the base unit
  - Converts between any two units
  - Formats numbers for display (integers without decimals, decimals with max 3 places)

- **generator.ts**: Creates puzzle rounds
  - Generates 10 unique puzzles per round
  - Ensures no duplicate questions or answers
  - Shuffles answers using Fisher-Yates algorithm
  - Validates child-friendly number ranges

#### UI Components (`src/components/`)

- **Board.tsx**: Main game board
  - Renders left column (questions) and right column (answers)
  - Manages item references for line calculations
  - Handles click interactions

- **LineOverlay.tsx**: SVG line rendering
  - Draws curved connections between matched items
  - Shows temporary drag line when selecting
  - Uses cubic Bezier curves for smooth lines

- **MatchItem.tsx**: Individual question/answer card
  - Displays text with large, child-friendly styling
  - Shows selection, connection, and correctness states

### State Management

The game state is managed in `App.tsx` using React hooks:

- `puzzles`: Array of question puzzles
- `answerOptions`: Shuffled answer options
- `connections`: Array of current matches
- `selectedLeftId`: Currently selected question ID
- `isChecked`: Whether answers have been checked
- `score`: Number of correct matches
- `correctMatches` / `wrongMatches`: Sets of puzzle IDs for feedback

## How to Add New Units

1. **Update `src/game/types.ts`**:
   ```typescript
   export type Unit = "mm" | "cm" | "dm" | "m" | "km" | "your-unit";
   ```

2. **Update `src/game/units.ts`**:
   Add conversion factor to `UNIT_TO_METERS`:
   ```typescript
   export const UNIT_TO_METERS: Record<Unit, number> = {
     // ... existing units
     "your-unit": 0.0001, // example: 0.0001 meters
   };
   ```

3. **Update `src/game/generator.ts`**:
   Add your unit to `ALL_UNITS` array:
   ```typescript
   const ALL_UNITS: Unit[] = ["mm", "cm", "dm", "m", "km", "your-unit"];
   ```

That's it! The conversion logic will automatically handle the new unit.

## How to Add New Difficulty Levels

1. **Update `src/game/types.ts`**:
   ```typescript
   export type Difficulty = "easy" | "hard" | "your-difficulty";
   ```

2. **Update `src/game/generator.ts`**:
   - Add new conversion pair rules in `generatePuzzle()` function
   - Adjust number generation logic (integers vs decimals)
   - Update validation rules

3. **Update `src/App.tsx`**:
   Add option to difficulty selector:
   ```tsx
   <option value="your-difficulty">Your Difficulty</option>
   ```

## How the SVG Line System Works

The SVG line system creates smooth, curved connections between matched items:

### Coordinate System

1. **Anchor Points**: Each item has an anchor point:
   - Left items: Right edge, vertical center
   - Right items: Left edge, vertical center

2. **Coordinate Calculation**: Uses `getBoundingClientRect()` to get element positions relative to the board container

3. **Conversion**: Converts screen coordinates to SVG-relative coordinates

### Line Drawing

Uses **cubic Bezier curves** for smooth connections:

```
M x1 y1                    # Move to start point
C (x1+dx) y1,              # First control point (horizontal offset)
  (x2-dx) y2,              # Second control point (horizontal offset)
  x2 y2                    # End point
```

- `dx` is a horizontal offset (default: 80px or 30% of distance)
- Creates an S-shaped curve between items

### Rendering

- **Connection Lines**: Drawn for all established matches
- **Drag Line**: Temporary dashed line shown when selecting a question
- **SVG Overlay**: Positioned absolutely over the board with `pointer-events: none`

### Updates

Lines recalculate on:
- Window resize
- New connections
- Layout changes

The system uses React refs to track DOM elements and `useEffect` hooks to update on changes.

## Testing

The project includes comprehensive unit tests using Vitest and React Testing Library.

### Running Tests

Run all tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm test -- --watch
```

Run tests with UI:
```bash
npm run test:ui
```

Generate test coverage:
```bash
npm run test:coverage
```

### Test Structure

Tests are organized in `__tests__` directories:

- **`src/game/__tests__/units.test.ts`**: Tests for unit conversion and number formatting
  - All unit conversion functions (mm, cm, dm, m, km)
  - Number formatting (integers, decimals, trailing zeros)
  - Edge cases and validation

- **`src/game/__tests__/generator.test.ts`**: Tests for puzzle generation
  - Round generation for both difficulty levels
  - Puzzle uniqueness and validation
  - Answer option mapping
  - Child-friendly result validation

### Test Coverage

The test suite covers:
- ✅ All unit conversion functions
- ✅ Number formatting logic
- ✅ Puzzle generation for Easy and Hard modes
- ✅ Answer option generation and shuffling
- ✅ Validation rules (child-friendly ranges, uniqueness)
- ✅ Edge cases and error handling

## Technologies Used

- **React 18**: UI framework
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server
- **CSS**: Styling (no external CSS framework)
- **Vitest**: Testing framework
- **React Testing Library**: Component testing utilities

## License

This project is open source and available for educational purposes.
