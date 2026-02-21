import { useRef, useEffect } from 'react';
import { ConversionQuestion } from '../utils/types';

interface QuestionCardProps {
  question: ConversionQuestion;
  isSelected: boolean;
  isMatched: boolean;
  onClick: () => void;
  onDragStart: (e: React.DragEvent) => void;
  setRef: (id: string, element: HTMLElement | null) => void;
}

export function QuestionCard({
  question,
  isSelected,
  isMatched,
  onClick,
  onDragStart,
  setRef,
}: QuestionCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      setRef(question.id, cardRef.current);
    }
    return () => {
      setRef(question.id, null);
    };
  }, [question.id, setRef]);

  return (
    <div
      ref={cardRef}
      className={`question-card ${isSelected ? 'selected' : ''} ${isMatched ? 'matched' : ''}`}
      onClick={onClick}
      draggable={!isMatched}
      onDragStart={onDragStart}
    >
      <div className="card-content">
        <div className="card-value">{question.value}</div>
        <div className="card-unit">{question.fromUnit}</div>
        <div className="card-arrow">→</div>
        <div className="card-target-unit">{question.toUnit}</div>
      </div>
      {isMatched && <div className="checkmark">✓</div>}
    </div>
  );
}
