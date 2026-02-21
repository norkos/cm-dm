import { Unit, ConversionQuestion, AnswerOption } from './types';

// Conversion factors to base unit (meters)
const CONVERSION_FACTORS: Record<Unit, number> = {
  mm: 0.001,
  cm: 0.01,
  dm: 0.1,
  m: 1,
  km: 1000,
};

/**
 * Convert a value from one unit to another
 */
export function convert(value: number, fromUnit: Unit, toUnit: Unit): number {
  // Convert to base unit (meters) first
  const valueInMeters = value * CONVERSION_FACTORS[fromUnit];
  // Convert from base unit to target unit
  return valueInMeters / CONVERSION_FACTORS[toUnit];
}

/**
 * Generate a random conversion question between adjacent units
 */
export function generateQuestion(): ConversionQuestion {
  const unitPairs: Array<[Unit, Unit]> = [
    ['mm', 'cm'],
    ['cm', 'mm'],
    ['cm', 'dm'],
    ['dm', 'cm'],
    ['dm', 'm'],
    ['m', 'dm'],
    ['m', 'km'],
    ['km', 'm'],
  ];

  let attempts = 0;
  const maxAttempts = 50;
  
  while (attempts < maxAttempts) {
    const [fromUnit, toUnit] = unitPairs[Math.floor(Math.random() * unitPairs.length)];
    
    // Generate a random value (1-100 for smaller units, 1-10 for km)
    let value: number;
    if (fromUnit === 'km') {
      value = Math.floor(Math.random() * 10) + 1;
    } else if (fromUnit === 'm') {
      value = Math.floor(Math.random() * 50) + 1;
    } else {
      value = Math.floor(Math.random() * 100) + 1;
    }

    const correctAnswer = convert(value, fromUnit, toUnit);
    
    // Check if answer is smaller than 0.1, if so regenerate
    if (correctAnswer < 0.1) {
      attempts++;
      continue;
    }
    
    // Round to 1 decimal place (0.1)
    const roundedTo01 = Math.round(correctAnswer * 10) / 10;
    // Round to 2 decimal places (0.01)
    const roundedTo001 = Math.round(correctAnswer * 100) / 100;
    
    // Check if rounding to 0.1 is different from rounding to 0.01
    // If they're the same, use this question
    if (roundedTo01 === roundedTo001) {
      return {
        id: `q-${Date.now()}-${Math.random()}`,
        value,
        fromUnit,
        toUnit,
        correctAnswer: roundedTo01, // Round to 1 decimal place
      };
    }
    
    attempts++;
  }
  
  // Fallback: if we can't find a suitable question after max attempts, return the last one
  const [fromUnit, toUnit] = unitPairs[Math.floor(Math.random() * unitPairs.length)];
  let value: number;
  if (fromUnit === 'km') {
    value = Math.floor(Math.random() * 10) + 1;
  } else if (fromUnit === 'm') {
    value = Math.floor(Math.random() * 50) + 1;
  } else {
    value = Math.floor(Math.random() * 100) + 1;
  }
  const correctAnswer = convert(value, fromUnit, toUnit);
  
  // Check if answer is smaller than 0.1 in fallback too
  if (correctAnswer < 0.1) {
    // If still too small, try a different conversion
    const [fallbackFrom, fallbackTo] = unitPairs.find(([f, t]) => {
      const testValue = 10;
      const testAnswer = convert(testValue, f, t);
      return testAnswer >= 0.1;
    }) || unitPairs[0];
    
    value = 10;
    const fallbackAnswer = convert(value, fallbackFrom, fallbackTo);
    
    return {
      id: `q-${Date.now()}-${Math.random()}`,
      value,
      fromUnit: fallbackFrom,
      toUnit: fallbackTo,
      correctAnswer: Math.round(fallbackAnswer * 10) / 10,
    };
  }
  
  return {
    id: `q-${Date.now()}-${Math.random()}`,
    value,
    fromUnit,
    toUnit,
    correctAnswer: Math.round(correctAnswer * 10) / 10,
  };
}

/**
 * Generate a set of questions for the game
 */
export function generateQuestions(count: number = 5, difficulty: 'beginners' | 'advanced' = 'beginners'): ConversionQuestion[] {
  if (difficulty === 'advanced') {
    return generateAdvancedQuestions(count);
  }
  
  const questions: ConversionQuestion[] = [];
  for (let i = 0; i < count; i++) {
    questions.push(generateQuestion());
  }
  return questions;
}

/**
 * Generate advanced questions where groups of 3 questions have the same input value but different units
 */
function generateAdvancedQuestions(count: number = 9): ConversionQuestion[] {
  const questions: ConversionQuestion[] = [];
  const unitPairs: Array<[Unit, Unit]> = [
    ['mm', 'cm'],
    ['cm', 'mm'],
    ['cm', 'dm'],
    ['dm', 'cm'],
    ['dm', 'm'],
    ['m', 'dm'],
    ['m', 'km'],
    ['km', 'm'],
  ];
  
  const numGroups = count / 3; // For 9 questions, we need 3 groups of 3
  
  // Generate groups of 3 questions with the same value but different units
  for (let groupIndex = 0; groupIndex < numGroups; groupIndex++) {
    const sharedValue = Math.floor(Math.random() * 50) + 10; // 10-60
    
    // Find three different unit pairs that can use the same value
    const foundPairs: Array<[Unit, Unit]> = [];
    let attempts = 0;
    
    while (attempts < 200 && foundPairs.length < 3) {
      const idx = Math.floor(Math.random() * unitPairs.length);
      const [from, to] = unitPairs[idx];
      
      // Check if this pair is already in foundPairs
      const isDuplicate = foundPairs.some(([f, t]) => f === from && t === to);
      
      if (!isDuplicate) {
        // Check if conversion results in valid rounded answer
        const answer = convert(sharedValue, from, to);
        
        // Skip if answer is smaller than 0.1
        if (answer < 0.1) {
          attempts++;
          continue;
        }
        
        const rounded_01 = Math.round(answer * 10) / 10;
        const rounded_001 = Math.round(answer * 100) / 100;
        
        // Check if answer is different from existing ones
        const isAnswerUnique = foundPairs.every(([f, t]) => {
          const existingAnswer = convert(sharedValue, f, t);
          const existingRounded = Math.round(existingAnswer * 10) / 10;
          return rounded_01 !== existingRounded;
        });
        
        // Ensure answer passes rounding validation and is unique
        if (rounded_01 === rounded_001 && isAnswerUnique) {
          foundPairs.push([from, to]);
        }
      }
      attempts++;
    }
    
    // If we found 3 valid pairs, create the three questions for this group
    if (foundPairs.length === 3) {
      foundPairs.forEach(([from, to], index) => {
        const answer = convert(sharedValue, from, to);
        questions.push({
          id: `q-${Date.now()}-${Math.random()}-${groupIndex}-${index}`,
          value: sharedValue,
          fromUnit: from,
          toUnit: to,
          correctAnswer: Math.round(answer * 10) / 10,
        });
      });
    } else {
      // Fallback: if we can't find 3 valid pairs, generate what we can
      for (let i = 0; i < 3; i++) {
        const fallbackValue = sharedValue;
        const [from, to] = unitPairs[Math.floor(Math.random() * unitPairs.length)];
        const answer = convert(fallbackValue, from, to);
        
        questions.push({
          id: `q-${Date.now()}-${Math.random()}-${groupIndex}-f${i}`,
          value: fallbackValue,
          fromUnit: from,
          toUnit: to,
          correctAnswer: Math.round(answer * 10) / 10,
        });
      }
    }
  }
  
  // Shuffle questions to separate groups with the same value
  const shuffled = shuffleArray(questions);
  
  return shuffled;
}

/**
 * Shuffle array using Fisher-Yates algorithm
 */
function shuffleArray(array: ConversionQuestion[]): ConversionQuestion[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  // Ensure pairs with same value are not adjacent
  let attempts = 0;
  while (attempts < 100) {
    let needsReshuffle = false;
    for (let i = 0; i < shuffled.length - 1; i++) {
      if (shuffled[i].value === shuffled[i + 1].value) {
        needsReshuffle = true;
        break;
      }
    }
    
    if (!needsReshuffle) {
      break;
    }
    
    // Reshuffle
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    attempts++;
  }
  
  return shuffled;
}

/**
 * Generate answer options including the correct answer and distractors
 */
export function generateAnswerOptions(
  question: ConversionQuestion,
  allQuestions: ConversionQuestion[]
): AnswerOption[] {
  const answers: AnswerOption[] = [];
  
  // Add the correct answer
  answers.push({
    id: `a-${question.id}`,
    value: question.correctAnswer,
    unit: question.toUnit,
  });

  // Generate distractors (wrong answers)
  const distractorCount = 3;
  const usedValues = new Set([question.correctAnswer]);
  
  for (let i = 0; i < distractorCount; i++) {
    let distractorValue: number;
    let attempts = 0;
    
    do {
      // Generate a value that's different from the correct answer
      const multiplier = Math.random() > 0.5 ? 0.1 : 10;
      distractorValue = Math.round((question.correctAnswer * multiplier) * 100) / 100;
      
      // Sometimes use values from other questions
      if (Math.random() > 0.5 && allQuestions.length > 1) {
        const otherQuestion = allQuestions[Math.floor(Math.random() * allQuestions.length)];
        if (otherQuestion.id !== question.id) {
          distractorValue = Math.round((otherQuestion.correctAnswer * (Math.random() > 0.5 ? 0.5 : 2)) * 100) / 100;
        }
      }
      
      attempts++;
      if (attempts > 20) {
        // Fallback: just use a simple variation
        distractorValue = question.correctAnswer + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 10) + 1);
      }
    } while (usedValues.has(distractorValue) && attempts < 30);
    
    usedValues.add(distractorValue);
    
    answers.push({
      id: `a-${question.id}-distractor-${i}`,
      value: distractorValue,
      unit: question.toUnit,
    });
  }

  // Shuffle the answers
  return answers.sort(() => Math.random() - 0.5);
}
