import { Unit, Puzzle, Difficulty, AnswerOption } from "./types";
import { convert, formatNumber } from "./units";

const ALL_UNITS: Unit[] = ["mm", "cm", "dm", "m", "km"];

// Easy mode: only adjacent unit conversions
const EASY_PAIRS: Array<[Unit, Unit]> = [
  ["mm", "cm"],
  ["cm", "dm"],
  ["dm", "m"],
  ["m", "km"],
];

/**
 * Generate a random integer between min and max (inclusive)
 */
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate a random decimal with up to 3 decimal places
 * Avoids repeating decimals by using simple fractions
 */
function randomDecimal(min: number, max: number): number {
  const simpleDecimals = [0.1, 0.2, 0.25, 0.5, 0.75, 1.5, 2.5, 5.5, 10.5, 12.5, 25.5, 50.5];
  const decimal = simpleDecimals[Math.floor(Math.random() * simpleDecimals.length)];
  const base = randomInt(min, max);
  return base + decimal;
}

/**
 * Check if a conversion result is child-friendly
 * (not too large or too small)
 */
function isChildFriendly(_value: number, result: number): boolean {
  // Result should be between 0.1 and 10000
  return result >= 0.1 && result <= 10000;
}

/**
 * Generate a single puzzle
 */
function generatePuzzle(
  difficulty: Difficulty,
  usedPairs: Set<string>,
  usedAnswers: Set<string>
): Puzzle | null {
  let fromUnit: Unit;
  let toUnit: Unit;
  let value: number;
  let attempts = 0;
  const maxAttempts = 100;

  do {
    attempts++;
    if (attempts > maxAttempts) return null;

    // Select unit pair based on difficulty
    if (difficulty === "easy") {
      const pair = EASY_PAIRS[Math.floor(Math.random() * EASY_PAIRS.length)];
      // Randomly choose direction
      if (Math.random() < 0.5) {
        [fromUnit, toUnit] = pair;
      } else {
        [toUnit, fromUnit] = pair;
      }
    } else {
      // Hard mode: any pair
      const units = [...ALL_UNITS];
      fromUnit = units[Math.floor(Math.random() * units.length)];
      const remainingUnits = units.filter(u => u !== fromUnit);
      toUnit = remainingUnits[Math.floor(Math.random() * remainingUnits.length)];
    }

    // Generate value based on difficulty
    if (difficulty === "easy") {
      value = randomInt(1, 100);
    } else {
      // 70% integers, 30% decimals
      if (Math.random() < 0.7) {
        value = randomInt(1, 200);
      } else {
        value = randomDecimal(1, 50);
      }
    }

    const pairKey = `${fromUnit}-${toUnit}-${value}`;
    if (usedPairs.has(pairKey)) continue;

    const result = convert(value, fromUnit, toUnit);
    const answerText = formatNumber(result);

    if (usedAnswers.has(answerText)) continue;
    if (!isChildFriendly(value, result)) continue;

    // Check if result has more than 3 decimal places (avoid ugly decimals)
    const decimalPlaces = answerText.includes('.') 
      ? answerText.split('.')[1].length 
      : 0;
    if (decimalPlaces > 3) continue;

    usedPairs.add(pairKey);
    usedAnswers.add(answerText);

    const id = `puzzle-${Date.now()}-${Math.random()}`;
    const questionText = `${formatNumber(value)} ${fromUnit} = ? ${toUnit}`;

    return {
      id,
      value,
      fromUnit,
      toUnit,
      correctValue: result,
      questionText,
      correctAnswerText: answerText,
    };
  } while (true);
}

/**
 * Shuffle array using Fisher-Yates algorithm
 */
function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Generate 10 unique puzzles for a round
 * Returns both puzzles and shuffled answer options
 */
export function generateRound(difficulty: Difficulty): {
  puzzles: Puzzle[];
  answerOptions: AnswerOption[];
} {
  const puzzles: Puzzle[] = [];
  const usedPairs = new Set<string>();
  const usedAnswers = new Set<string>();

  while (puzzles.length < 10) {
    const puzzle = generatePuzzle(difficulty, usedPairs, usedAnswers);
    if (puzzle) {
      puzzles.push(puzzle);
    } else {
      // If we can't generate more, break to avoid infinite loop
      break;
    }
  }

  // Create answer options with correct mappings
  const answerOptions: AnswerOption[] = puzzles.map(puzzle => ({
    id: `answer-${puzzle.id}`,
    answerText: puzzle.correctAnswerText,
    isCorrect: true,
    correctPuzzleId: puzzle.id,
  }));

  // Shuffle the answer options
  const shuffledAnswers = shuffle(answerOptions);

  return {
    puzzles,
    answerOptions: shuffledAnswers,
  };
}
