export type Unit = "mm" | "cm" | "dm" | "m" | "km";

export type Difficulty = "easy" | "hard";

export interface Puzzle {
  id: string;
  value: number;
  fromUnit: Unit;
  toUnit: Unit;
  correctValue: number;
  questionText: string;
  correctAnswerText: string; // The formatted correct answer
}

export interface AnswerOption {
  id: string;
  answerText: string;
  isCorrect: boolean; // Whether this is the correct answer for any puzzle
  correctPuzzleId?: string; // The puzzle ID this answer belongs to (if correct)
}

export interface Connection {
  leftId: string;
  rightId: string;
}
