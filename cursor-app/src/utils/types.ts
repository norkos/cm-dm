export type Unit = 'mm' | 'cm' | 'dm' | 'm' | 'km';

export interface ConversionQuestion {
  id: string;
  value: number;
  fromUnit: Unit;
  toUnit: Unit;
  correctAnswer: number;
}

export interface Match {
  questionId: string;
  answerId: string;
  isCorrect: boolean;
}

export interface AnswerOption {
  id: string;
  value: number;
  unit: Unit;
}
