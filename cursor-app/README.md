# Unit Conversion Matching Game

A kid-friendly, interactive web application that teaches metric unit conversions through an engaging matching game. Players connect conversion questions to their correct answers using either click-to-connect or drag-and-drop, with visual SVG lines showing the connections.

## About

This educational game helps children learn metric unit conversions (millimeters, centimeters, decimeters, meters, and kilometers) through hands-on practice. The game features a colorful, playful interface designed specifically for young learners, making math practice fun and engaging.

## Features

### 🎮 Game Modes

- **Beginners Mode**: 8 conversion examples with straightforward matching
- **Advanced Mode**: 9 conversion examples organized into 3 groups of 3, where each group shares the same input value but uses different unit conversions

### 🎯 Core Capabilities

- **Interactive Matching**: Connect questions to answers using:
  - Click-to-connect: Click a question, then click an answer
  - Drag-and-drop: Drag from question to answer card
  
- **Visual Feedback**:
  - ✅ Green lines and checkmarks for correct matches
  - ❌ Red lines with shake animation for incorrect matches (auto-disconnects after animation)
  - 🎉 Celebration modal when all matches are completed

- **Smart Question Generation**:
  - Only generates questions with answers ≥ 0.1
  - Ensures rounding consistency (0.1 place matches 0.01 place)
  - In Advanced mode, ensures pairs/groups with same values are separated in the display
  - Answers are rounded to 1 decimal place

- **Kid-Friendly Design**:
  - Bright, cheerful color palette
  - Large, readable fonts
  - Smooth animations
  - Responsive layout that works on tablets
  - Hidden scrollbars for cleaner interface

### 🎨 User Interface

- Clean, modern design with gradient backgrounds
- Clear visual hierarchy
- Easy-to-use difficulty selector
- "New Game" button to regenerate questions
- "Play Again" button in celebration modal

## Technologies

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling with animations and gradients
- **SVG** - Dynamic line connections between matches

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cm-dm
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in the terminal).

### Building for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## How to Play

1. **Select Difficulty**: Choose "Beginners" or "Advanced" mode
2. **Match Questions to Answers**: 
   - Click a question card on the left, then click its matching answer on the right
   - OR drag a question card and drop it on the correct answer
3. **Complete the Game**: Match all questions correctly to see the celebration screen
4. **Play Again**: Click "New Game" or "Play Again" to generate new questions

## Project Structure

```
src/
├── components/
│   ├── MatchingGame.tsx    # Main game component
│   ├── QuestionCard.tsx     # Left-side question cards
│   ├── AnswerCard.tsx       # Right-side answer cards
│   └── SVGConnector.tsx    # SVG line rendering
├── utils/
│   ├── conversions.ts      # Conversion logic and question generation
│   └── types.ts            # TypeScript type definitions
├── styles/
│   └── App.css             # Global styles
├── App.tsx                  # Root component
└── index.tsx               # Entry point
```

## Educational Value

This game teaches:
- Metric unit conversions between adjacent units:
  - Millimeters ↔ Centimeters (1 cm = 10 mm)
  - Centimeters ↔ Decimeters (1 dm = 10 cm)
  - Decimeters ↔ Meters (1 m = 10 dm)
  - Meters ↔ Kilometers (1 km = 1000 m)
- Pattern recognition in unit conversions
- Problem-solving through trial and error
- Visual-spatial reasoning through matching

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

- **`src/utils/__tests__/conversions.test.ts`**: Tests for conversion logic and question generation
  - Unit conversion functions
  - Question generation validation
  - Difficulty mode testing
  
- **`src/components/__tests__/QuestionCard.test.tsx`**: Tests for question card component
  - Rendering and display
  - Selection state
  - Match state
  - Click interactions

- **`src/components/__tests__/AnswerCard.test.tsx`**: Tests for answer card component
  - Rendering and display
  - Selection state
  - Match state
  - Click interactions

### Test Coverage

The test suite covers:
- ✅ All unit conversion functions (mm, cm, dm, m, km)
- ✅ Question generation for both difficulty modes
- ✅ Component rendering and state management
- ✅ User interactions (clicks, selections)
- ✅ Edge cases and validation

## Browser Support

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

This project is open source and available for educational purposes.
