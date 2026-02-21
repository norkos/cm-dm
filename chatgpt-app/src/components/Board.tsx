import React, { useRef, useEffect, useState } from "react";
import { Puzzle, AnswerOption, Connection } from "../game/types";
import { MatchItem } from "./MatchItem";
import { LineOverlay } from "./LineOverlay";
import "./Board.css";

interface BoardProps {
  puzzles: Puzzle[];
  answerOptions: AnswerOption[];
  connections: Connection[];
  selectedLeftId: string | null;
  isChecked: boolean;
  correctMatches: Set<string>;
  wrongMatches: Set<string>;
  onItemClick: (id: string, side: "left" | "right") => void;
}

export const Board: React.FC<BoardProps> = ({
  puzzles,
  answerOptions,
  connections,
  selectedLeftId,
  isChecked,
  correctMatches,
  wrongMatches,
  onItemClick,
}) => {
  const boardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number } | null>(null);
  const leftItemRefs = useRef<Map<string, HTMLElement>>(new Map());
  const rightItemRefs = useRef<Map<string, HTMLElement>>(new Map());

  // Track mouse position for drag line
  useEffect(() => {
    if (!selectedLeftId) {
      setMousePosition(null);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (boardRef.current) {
        const rect = boardRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [selectedLeftId]);

  // Get connection status for items
  const getLeftConnection = (puzzleId: string): string | null => {
    const conn = connections.find((c) => c.leftId === puzzleId);
    return conn ? conn.rightId : null;
  };

  const getRightConnection = (answerId: string): string | null => {
    const conn = connections.find((c) => c.rightId === answerId);
    return conn ? conn.leftId : null;
  };

  // Prepare items for LineOverlay
  const leftItems = puzzles.map((puzzle) => ({
    id: puzzle.id,
    element: leftItemRefs.current.get(puzzle.id) || null,
  }));

  const rightItems = answerOptions.map((answer) => ({
    id: answer.id,
    element: rightItemRefs.current.get(answer.id) || null,
  }));

  return (
    <div ref={boardRef} className="board-container">
      <div className="board-column board-column-left">
        <h2 className="column-title">Questions</h2>
        {puzzles.map((puzzle) => {
          const connectedRightId = getLeftConnection(puzzle.id);
          const isSelected = selectedLeftId === puzzle.id;
          const isConnected = connectedRightId !== null;
          const isCorrect = isChecked && correctMatches.has(puzzle.id);
          const isWrong = isChecked && wrongMatches.has(puzzle.id);

          return (
            <div
              key={puzzle.id}
              ref={(el) => {
                if (el) leftItemRefs.current.set(puzzle.id, el);
              }}
            >
              <MatchItem
                id={puzzle.id}
                text={puzzle.questionText}
                side="left"
                isSelected={isSelected}
                isConnected={isConnected}
                isCorrect={isCorrect}
                isWrong={isWrong}
                onClick={() => onItemClick(puzzle.id, "left")}
              />
            </div>
          );
        })}
      </div>

      <div className="board-column board-column-right">
        <h2 className="column-title">Answers</h2>
        {answerOptions.map((answer) => {
          const connectedLeftId = getRightConnection(answer.id);
          const isSelected = false; // Right items can't be selected
          const isConnected = connectedLeftId !== null;
          const isCorrect = isChecked && correctMatches.has(connectedLeftId || "");
          const isWrong = isChecked && wrongMatches.has(connectedLeftId || "");

          return (
            <div
              key={answer.id}
              ref={(el) => {
                if (el) rightItemRefs.current.set(answer.id, el);
              }}
            >
              <MatchItem
                id={answer.id}
                text={answer.answerText}
                side="right"
                isSelected={isSelected}
                isConnected={isConnected}
                isCorrect={isCorrect}
                isWrong={isWrong}
                onClick={() => onItemClick(answer.id, "right")}
              />
            </div>
          );
        })}
      </div>

      <LineOverlay
        connections={connections}
        leftItems={leftItems}
        rightItems={rightItems}
        selectedLeftId={selectedLeftId}
        mousePosition={mousePosition}
        boardRef={boardRef}
      />
    </div>
  );
};
