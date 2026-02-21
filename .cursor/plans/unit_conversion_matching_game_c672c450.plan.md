---
name: Unit Conversion Matching Game
overview: Build a kid-friendly React + TypeScript web app that teaches metric unit conversions (mm, cm, dm, m, km) through an interactive matching game with SVG line connections.
todos: []
---

# Unit Conversion Matching Game

## Overview

A local, client-side React + TypeScript web application that teaches metric unit conversions through an interactive matching game. Players connect questions on the left to answers on the right using either click-to-connect or drag-and-drop, with SVG lines visualizing the connections.

## Architecture

```
src/
├── App.tsx                 # Main app component
├── components/
│   ├── MatchingGame.tsx   # Core game component
│   ├── QuestionCard.tsx   # Left-side question cards
│   ├── AnswerCard.tsx     # Right-side answer cards
│   └── SVGConnector.tsx   # SVG line rendering between matches
├── utils/
│   ├── conversions.ts     # Conversion logic and question generation
│   └── types.ts           # TypeScript type definitions
├── styles/
│   └── App.css            # Global styles (kid-friendly colors, fonts)
└── index.tsx              # Entry point
```

## Key Features

### 1. Conversion System (`utils/conversions.ts`)

- Generate random conversion questions between adjacent units:
  - mm ↔ cm (1 cm = 10 mm)
  - cm ↔ dm (1 dm = 10 cm)
  - dm ↔ m (1 m = 10 dm)
  - m ↔ km (1 km = 1000 m)
- Generate 4-6 questions per game with shuffled answers
- Calculate correct answers programmatically

### 2. Matching Game Component (`components/MatchingGame.tsx`)

- Render question cards on the left, answer cards on the right
- Track selected question and answer pairs
- Support both interaction methods:
  - **Click mode**: Click question → click answer to connect
  - **Drag mode**: Drag from question card to answer card
- Manage game state (matches, feedback, completion)

### 3. SVG Line Connections (`components/SVGConnector.tsx`)

- Render SVG `<line>` elements connecting matched pairs
- Calculate positions using `getBoundingClientRect()` for card positions
- Animate line drawing for visual appeal
- Update lines on window resize

### 4. Visual Feedback

- Correct matches: Green line + checkmark animation
- Incorrect matches: Red line + shake animation, then auto-disconnect
- Completed game: Celebration animation

### 5. Kid-Friendly Design

- Bright, cheerful color palette
- Large, readable fonts
- Clear visual hierarchy
- Smooth animations
- Responsive layout (works on tablets)

## Technical Implementation

### State Management

- React hooks (`useState`, `useRef`, `useEffect`)
- Track: `questions`, `answers`, `matches`, `selectedQuestion`, `selectedAnswer`, `feedback`

### SVG Positioning

- Use absolute positioning overlay for SVG canvas
- Calculate connection points from card center positions
- Handle responsive repositioning with resize listeners

### Drag & Drop

- HTML5 drag API (`onDragStart`, `onDragOver`, `onDrop`)
- Visual drag preview
- Drop zone highlighting

## File Structure

- `package.json`: React, TypeScript, Vite (or Create React App)
- `tsconfig.json`: TypeScript configuration
- `index.html`: HTML entry point
- `vite.config.ts` (if using Vite): Build configuration

## Dependencies

- `react` & `react-dom`
- `typescript`
- Build tool: Vite (recommended) or CRA

## Styling Approach

- CSS modules or regular CSS
- Kid-friendly: rounded corners, soft shadows, playful colors
- Accessible: high contrast, large touch targets (min 44px)