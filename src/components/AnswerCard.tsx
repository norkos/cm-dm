import { useRef, useEffect } from 'react';
import { AnswerOption } from '../utils/types';

interface AnswerCardProps {
  answer: AnswerOption;
  isSelected: boolean;
  isMatched: boolean;
  onClick: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  setRef: (id: string, element: HTMLElement | null) => void;
}

export function AnswerCard({
  answer,
  isSelected,
  isMatched,
  onClick,
  onDragOver,
  onDrop,
  setRef,
}: AnswerCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      setRef(answer.id, cardRef.current);
    }
    return () => {
      setRef(answer.id, null);
    };
  }, [answer.id, setRef]);

  return (
    <div
      ref={cardRef}
      className={`answer-card ${isSelected ? 'selected' : ''} ${isMatched ? 'matched' : ''}`}
      onClick={onClick}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <div className="card-content">
        <div className="card-value">{answer.value}</div>
        <div className="card-unit">{answer.unit}</div>
      </div>
      {isMatched && <div className="checkmark">✓</div>}
    </div>
  );
}
