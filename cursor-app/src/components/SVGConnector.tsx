import { useEffect, useRef, useState } from 'react';
import { Match } from '../utils/types';

interface SVGConnectorProps {
  matches: Match[];
  questionRefs: Map<string, HTMLElement>;
  answerRefs: Map<string, HTMLElement>;
}

interface Line {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  isCorrect: boolean;
  questionId: string;
  answerId: string;
}

export function SVGConnector({ matches, questionRefs, answerRefs }: SVGConnectorProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const updateLines = () => {
    if (!svgRef.current) return;

    const container = svgRef.current.parentElement;
    if (!container) return;

    const newLines: Line[] = [];
    const containerRect = container.getBoundingClientRect();

    matches.forEach((match) => {
      const questionEl = questionRefs.get(match.questionId);
      const answerEl = answerRefs.get(match.answerId);

      if (questionEl && answerEl) {
        const questionRect = questionEl.getBoundingClientRect();
        const answerRect = answerEl.getBoundingClientRect();

        const x1 = questionRect.right - containerRect.left;
        const y1 = questionRect.top + questionRect.height / 2 - containerRect.top;
        const x2 = answerRect.left - containerRect.left;
        const y2 = answerRect.top + answerRect.height / 2 - containerRect.top;

        newLines.push({
          x1,
          y1,
          x2,
          y2,
          isCorrect: match.isCorrect,
          questionId: match.questionId,
          answerId: match.answerId,
        });
      }
    });

    setLines(newLines);
    setDimensions({
      width: containerRect.width,
      height: containerRect.height,
    });
  };

  useEffect(() => {
    updateLines();

    const handleResize = () => {
      updateLines();
    };

    window.addEventListener('resize', handleResize);
    // Use a small delay to ensure DOM is updated
    const timeoutId = setTimeout(updateLines, 100);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, [matches, questionRefs, answerRefs]);

  // Update lines when matches change
  useEffect(() => {
    const timeoutId = setTimeout(updateLines, 50);
    return () => clearTimeout(timeoutId);
  }, [matches]);

  return (
    <svg
      ref={svgRef}
      className="svg-connector"
      width={dimensions.width}
      height={dimensions.height}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      {lines.map((line, index) => (
        <line
          key={`${line.questionId}-${line.answerId}-${index}`}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke={line.isCorrect ? '#4CAF50' : '#F44336'}
          strokeWidth="3"
          strokeLinecap="round"
          className={line.isCorrect ? 'line-correct' : 'line-incorrect'}
          style={{
            transition: 'stroke 0.3s ease',
          }}
        />
      ))}
    </svg>
  );
}
