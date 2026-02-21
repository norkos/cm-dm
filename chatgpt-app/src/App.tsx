import React, { useState, useCallback } from "react";
import { Puzzle, AnswerOption, Connection, Difficulty } from "./game/types";
import { generateRound } from "./game/generator";
import { Board } from "./components/Board";
import "./App.css";

function App() {
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [puzzles, setPuzzles] = useState<Puzzle[]>([]);
  const [answerOptions, setAnswerOptions] = useState<AnswerOption[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [isChecked, setIsChecked] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [correctMatches, setCorrectMatches] = useState<Set<string>>(new Set());
  const [wrongMatches, setWrongMatches] = useState<Set<string>>(new Set());

  // Start a new round
  const startNewRound = useCallback((roundDifficulty?: Difficulty) => {
    const roundDiff = roundDifficulty || difficulty;
    const { puzzles: newPuzzles, answerOptions: newAnswers } = generateRound(roundDiff);
    setPuzzles(newPuzzles);
    setAnswerOptions(newAnswers);
    setSelectedLeftId(null);
    setConnections([]);
    setIsChecked(false);
    setScore(null);
    setCorrectMatches(new Set());
    setWrongMatches(new Set());
  }, [difficulty]);

  // Initialize on mount
  React.useEffect(() => {
    startNewRound();
  }, []);

  // Handle item click
  const handleItemClick = useCallback(
    (id: string, side: "left" | "right") => {
      if (isChecked) return; // Don't allow changes after checking

      if (side === "left") {
        // Clicking a left item selects it (or deselects if already selected)
        if (selectedLeftId === id) {
          setSelectedLeftId(null);
        } else {
          setSelectedLeftId(id);
        }
      } else {
        // Clicking a right item connects it to the selected left item
        if (selectedLeftId) {
          setConnections((prev) => {
            // Remove any existing connection for this left item
            const filtered = prev.filter((c) => c.leftId !== selectedLeftId);
            // Remove any existing connection for this right item
            const filtered2 = filtered.filter((c) => c.rightId !== id);
            // Add new connection
            return [...filtered2, { leftId: selectedLeftId, rightId: id }];
          });
          setSelectedLeftId(null);
        }
      }
    },
    [selectedLeftId, isChecked]
  );

  // Clear all matches
  const clearMatches = useCallback(() => {
    if (isChecked) return;
    setConnections([]);
    setSelectedLeftId(null);
  }, [isChecked]);

  // Check answers
  const checkAnswers = useCallback(() => {
    if (isChecked) return;

    const correct = new Set<string>();
    const wrong = new Set<string>();

    connections.forEach((conn) => {
      const puzzle = puzzles.find((p) => p.id === conn.leftId);
      const answer = answerOptions.find((a) => a.id === conn.rightId);

      // Check if this answer belongs to this puzzle
      if (puzzle && answer && answer.correctPuzzleId === puzzle.id) {
        correct.add(puzzle.id);
      } else {
        wrong.add(puzzle.id);
      }
    });

    // Mark unconnected puzzles as wrong
    puzzles.forEach((puzzle) => {
      const hasConnection = connections.some((c) => c.leftId === puzzle.id);
      if (!hasConnection) {
        wrong.add(puzzle.id);
      }
    });

    setCorrectMatches(correct);
    setWrongMatches(wrong);
    setScore(correct.size);
    setIsChecked(true);
  }, [connections, puzzles, answerOptions, isChecked]);

  // Get result message
  const getResultMessage = () => {
    if (score === null) return "";
    if (score === 10) return "Amazing! Unit master! 🎉";
    if (score >= 7) return "Great job! Almost perfect! 👏";
    return "Nice try! Let's practice again! 💪";
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Unit Conversion Game</h1>
        <p className="app-subtitle">Match the questions with the correct answers!</p>
      </header>

      <div className="app-controls">
        <div className="control-group">
          <label htmlFor="difficulty" className="control-label">
            Difficulty:
          </label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => {
              const newDifficulty = e.target.value as Difficulty;
              setDifficulty(newDifficulty);
              startNewRound(newDifficulty);
            }}
            className="control-select"
            disabled={isChecked}
          >
            <option value="easy">Easy</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <button
          onClick={startNewRound}
          className="btn btn-primary"
          disabled={!isChecked && connections.length > 0}
        >
          New Round
        </button>
      </div>

      {puzzles.length > 0 && (
        <Board
          puzzles={puzzles}
          answerOptions={answerOptions}
          connections={connections}
          selectedLeftId={selectedLeftId}
          isChecked={isChecked}
          correctMatches={correctMatches}
          wrongMatches={wrongMatches}
          onItemClick={handleItemClick}
        />
      )}

      <div className="app-footer">
        <button
          onClick={clearMatches}
          className="btn btn-secondary"
          disabled={isChecked || connections.length === 0}
        >
          Clear Matches
        </button>

        <button
          onClick={checkAnswers}
          className="btn btn-primary"
          disabled={isChecked || connections.length === 0}
        >
          Check Answers
        </button>

        {isChecked && score !== null && (
          <div className="score-display">
            <div className="score-value">
              Score: {score} / 10
            </div>
            <div className="score-message">{getResultMessage()}</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
