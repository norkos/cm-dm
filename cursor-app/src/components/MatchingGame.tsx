import { useState, useRef, useCallback, useEffect } from 'react';
import { ConversionQuestion, AnswerOption, Match } from '../utils/types';
import { generateQuestions } from '../utils/conversions';
import { QuestionCard } from './QuestionCard';
import { AnswerCard } from './AnswerCard';
import { SVGConnector } from './SVGConnector';

export function MatchingGame() {
  const [difficulty, setDifficulty] = useState<'beginners' | 'advanced'>('beginners');
  const [questions, setQuestions] = useState<ConversionQuestion[]>([]);
  const [answers, setAnswers] = useState<AnswerOption[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | null>(null);
  const [draggedQuestionId, setDraggedQuestionId] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  
  const questionRefs = useRef<Map<string, HTMLElement>>(new Map());
  const answerRefs = useRef<Map<string, HTMLElement>>(new Map());

  const setQuestionRef = useCallback((id: string, element: HTMLElement | null) => {
    if (element) {
      questionRefs.current.set(id, element);
    } else {
      questionRefs.current.delete(id);
    }
  }, []);

  const setAnswerRef = useCallback((id: string, element: HTMLElement | null) => {
    if (element) {
      answerRefs.current.set(id, element);
    } else {
      answerRefs.current.delete(id);
    }
  }, []);

  const initializeGame = useCallback((newDifficulty?: 'beginners' | 'advanced') => {
    const currentDifficulty = newDifficulty || difficulty;
    const count = currentDifficulty === 'advanced' ? 9 : 8;
    const newQuestions = generateQuestions(count, currentDifficulty);
    setQuestions(newQuestions);
    
    // Create one correct answer for each question
    const newAnswers: AnswerOption[] = newQuestions.map((question) => ({
      id: `a-${question.id}`,
      value: question.correctAnswer,
      unit: question.toUnit,
    }));
    
    // Shuffle the answers
    const shuffledAnswers = newAnswers.sort(() => Math.random() - 0.5);
    setAnswers(shuffledAnswers);
    
    setMatches([]);
    setSelectedQuestionId(null);
    setSelectedAnswerId(null);
    setDraggedQuestionId(null);
    setIsComplete(false);
  }, [difficulty]);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  const checkMatch = useCallback((questionId: string, answerId: string): boolean => {
    // Check if the answer ID matches the question ID (correct answer format: a-{questionId})
    return answerId === `a-${questionId}`;
  }, []);

  const handleQuestionClick = useCallback((questionId: string) => {
    if (matches.some((m) => m.questionId === questionId)) return; // Already matched
    
    if (selectedQuestionId === questionId) {
      setSelectedQuestionId(null);
    } else {
      setSelectedQuestionId(questionId);
      setSelectedAnswerId(null);
    }
  }, [selectedQuestionId, matches]);

  const handleAnswerClick = useCallback((answerId: string) => {
    if (matches.some((m) => m.answerId === answerId)) return; // Already matched
    
    if (selectedQuestionId) {
      const isCorrect = checkMatch(selectedQuestionId, answerId);
      const newMatch: Match = {
        questionId: selectedQuestionId,
        answerId,
        isCorrect,
      };
      
      setMatches((prev) => {
        const updated = [...prev, newMatch];
        // Check if game is complete after state update
        if (isCorrect && updated.length === questions.length) {
          setTimeout(() => setIsComplete(true), 500);
        }
        return updated;
      });
      setSelectedQuestionId(null);
      setSelectedAnswerId(null);
      
      if (!isCorrect) {
        // Remove incorrect match after animation
        setTimeout(() => {
          setMatches((prev) => prev.filter((m) => m !== newMatch));
        }, 1500);
      }
    } else {
      if (selectedAnswerId === answerId) {
        setSelectedAnswerId(null);
      } else {
        setSelectedAnswerId(answerId);
      }
    }
  }, [selectedQuestionId, selectedAnswerId, matches, questions.length, checkMatch]);

  const handleDragStart = useCallback((e: React.DragEvent, questionId: string) => {
    if (matches.some((m) => m.questionId === questionId)) {
      e.preventDefault();
      return;
    }
    setDraggedQuestionId(questionId);
    e.dataTransfer.effectAllowed = 'move';
  }, [matches]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, answerId: string) => {
    e.preventDefault();
    
    if (draggedQuestionId && !matches.some((m) => m.answerId === answerId)) {
      const isCorrect = checkMatch(draggedQuestionId, answerId);
      const newMatch: Match = {
        questionId: draggedQuestionId,
        answerId,
        isCorrect,
      };
      
      setMatches((prev) => {
        const updated = [...prev, newMatch];
        // Check if game is complete after state update
        if (isCorrect && updated.length === questions.length) {
          setTimeout(() => setIsComplete(true), 500);
        }
        return updated;
      });
      setDraggedQuestionId(null);
      
      if (!isCorrect) {
        // Remove incorrect match after animation
        setTimeout(() => {
          setMatches((prev) => prev.filter((m) => m !== newMatch));
        }, 1500);
      }
    }
  }, [draggedQuestionId, matches, questions.length, checkMatch]);

  return (
    <div className="matching-game">
      <div className="game-header">
        <h1>Unit Conversion Matching Game</h1>
        <div className="difficulty-selector">
          <button
            onClick={() => {
              setDifficulty('beginners');
              initializeGame('beginners');
            }}
            className={`difficulty-button ${difficulty === 'beginners' ? 'active' : ''}`}
          >
            Beginners
          </button>
          <button
            onClick={() => {
              setDifficulty('advanced');
              initializeGame('advanced');
            }}
            className={`difficulty-button ${difficulty === 'advanced' ? 'active' : ''}`}
          >
            Advanced
          </button>
        </div>
        <button onClick={() => initializeGame()} className="reset-button">
          New Game
        </button>
      </div>
      
      {isComplete && (
        <div className="celebration" onClick={() => setIsComplete(false)}>
          <div className="celebration-content" onClick={(e) => e.stopPropagation()}>
            <h2>🎉 Great Job! 🎉</h2>
            <p>You matched all the conversions correctly!</p>
            <button 
              onClick={() => {
                setIsComplete(false);
                initializeGame();
              }} 
              className="reset-button" 
              style={{ marginTop: '20px' }}
            >
              Play Again
            </button>
          </div>
        </div>
      )}
      
      <div className="game-container">
        <SVGConnector
          matches={matches}
          questionRefs={questionRefs.current}
          answerRefs={answerRefs.current}
        />
        
        <div className="questions-column">
          <h2>Convert:</h2>
          {questions.map((question) => {
            const isMatched = matches.some((m) => m.questionId === question.id && m.isCorrect);
            return (
              <QuestionCard
                key={question.id}
                question={question}
                isSelected={selectedQuestionId === question.id}
                isMatched={isMatched}
                onClick={() => handleQuestionClick(question.id)}
                onDragStart={(e) => handleDragStart(e, question.id)}
                setRef={setQuestionRef}
              />
            );
          })}
        </div>
        
        <div className="answers-column">
          <h2>To:</h2>
          {answers.map((answer) => {
            const isMatched = matches.some((m) => m.answerId === answer.id && m.isCorrect);
            return (
              <AnswerCard
                key={answer.id}
                answer={answer}
                isSelected={selectedAnswerId === answer.id}
                isMatched={isMatched}
                onClick={() => handleAnswerClick(answer.id)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, answer.id)}
                setRef={setAnswerRef}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
