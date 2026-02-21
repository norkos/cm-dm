# 01 — Role

You are a React + TypeScript engineer and a kid-friendly UX designer.

Your task is to build a local web application (no backend) that teaches children how to convert between:

- mm
- cm
- dm
- m
- km

The application must:

- Be simple and intuitive
- Be visually clear and child-friendly
- Use interactive SVG curved lines for matching
- Contain clean, readable, and extensible code
- Follow best practices for React + TypeScript

The focus is:
- Educational clarity
- Strong UX for children
- Solid architecture
- Maintainable code

# 02 — Tech Stack & Project Setup

## Required Stack

- React
- TypeScript
- Vite
- Fully client-side (no backend)
- No database

## Styling

- Simple CSS or Tailwind
- Large click areas
- High contrast
- Clear typography
- Responsive layout

## Project Requirements

Provide a README.md including:

npm install  
npm run dev  

Also include:

- Short architecture explanation
- How to add new units
- How to add new difficulty levels
- How the SVG line system works

# 03 — Core Game Rules

Each round must contain:

- Exactly 10 puzzles
- Left column: conversion questions
- Right column: shuffled answers
- One-to-one matching

Example:

Left:
250 cm = ? mm

Right:
2500 mm

## Interaction Rules

- User connects left item to right item
- A curved SVG line appears between them
- Each left can connect to only one right
- Each right can connect to only one left
- If user connects to an already used item:
  - The old connection is replaced

User must be able to:

- Replace a connection
- Remove a connection
- Clear all matches
- Check answers
- Start a new round

After checking:

- Show score: X / 10
- Highlight correct matches (green)
- Highlight wrong matches (red)
- Optionally allow retry

# 04 — Difficulty Levels

## Easy Mode

Allowed conversions:

- mm ↔ cm
- cm ↔ dm
- dm ↔ m
- m ↔ km

Rules:

- Integers only
- No decimals
- Avoid very large results
- Child-friendly numbers

---

## Hard Mode

Allowed conversions:

- Any pair among:
  mm, cm, dm, m, km

Allow:

- Integers
- Simple decimals (0.2, 1.5, 12.5, etc.)
- Maximum 3 decimal places
- No repeating decimals
- Avoid unreadable small/huge values

Results must always be clear and formatted properly.

# 05 — Data Model & Conversion Logic

## Base Unit

Use meters as base unit.

Conversion factors:

- mm = 0.001 m
- cm = 0.01 m
- dm = 0.1 m
- m = 1 m
- km = 1000 m

---

## Types

type Unit = "mm" | "cm" | "dm" | "m" | "km"

type Puzzle = {
  id: string
  value: number
  fromUnit: Unit
  toUnit: Unit
  correctValue: number
  questionText: string
  answerText: string
}

---

## Generator Rules

- Generate 10 unique puzzles
- No duplicate (value, fromUnit, toUnit)
- No duplicate answerText
- Shuffle answers using Fisher–Yates
- Avoid ugly decimals
- Limit to max 3 decimal places

# 06 — SVG Line Matching System

## Layout Structure

Board container:
- position: relative

Render:
- Left column
- Right column
- SVG overlay (absolute positioned)

SVG:
- Full width & height of board
- pointer-events: none

---

## Anchor Point Calculation

For left item:
- x = right edge of left card
- y = vertical center of left card

For right item:
- x = left edge of right card
- y = vertical center of right card

Use:

getBoundingClientRect()

Convert to board-local coordinates.

Recalculate on:
- window resize
- layout change
- use ResizeObserver if possible

---

## Line Drawing

Use cubic bezier curves:

M x1 y1  
C (x1+dx) y1, (x2-dx) y2, x2 y2  

dx can be fixed (e.g., 80) or dynamic.

---

## Active Drag Line

When dragging:
- Show temporary line
- Endpoint follows cursor
- On release over valid target → commit connection

# 07 — Game State Management

## State Structure

selectedLeftId: string | null  
connections: Record<leftId, rightId>  
reverseConnections: Record<rightId, leftId>  
isChecked: boolean  
score: number | null  

---

## Rules

- One left → one right
- One right → one left
- Replace existing connections automatically
- Clear matches resets state
- Check validates by comparing IDs (not text)

---

## Validation

Score is number of correct matches.

Correct match:
puzzle.correctAnswerId === connectedRightId

# 08 — UI Structure

## Layout

Header:
- Game title

Controls:
- Difficulty selector
- New Round button

Board:
- Left list (10)
- Right list (10)
- SVG overlay

Footer:
- Clear matches
- Check
- Next round

---

## Result Messages

10/10:
Amazing! Unit master!

7–9:
Great job! Almost perfect!

Below 7:
Nice try! Let's practice again!

# 09 — Number Formatting

Create a single formatting helper.

Rules:

- Integers: no decimals
- Decimals: max 3 places
- Trim trailing zeros
- Use dot separator

Do NOT compare formatted strings.
Compare numeric values or IDs only.

Generator must avoid values that produce repeating decimals.

# 10 — Project Structure

Recommended structure:

src/
  game/
    types.ts
    units.ts
    generator.ts
  components/
    Board.tsx
    LineOverlay.tsx
    MatchItem.tsx
  App.tsx

---

## Requirements

- Clean TypeScript types
- Clear separation of logic and UI
- Comment SVG math clearly
- Code easy to extend
- Easy to add new units
- Easy to add new difficulty modes