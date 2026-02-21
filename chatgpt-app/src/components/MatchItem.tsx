import React from "react";
import "./MatchItem.css";

export interface MatchItemProps {
  id: string;
  text: string;
  side: "left" | "right";
  isSelected: boolean;
  isConnected: boolean;
  isCorrect?: boolean;
  isWrong?: boolean;
  onClick: () => void;
}

export const MatchItem: React.FC<MatchItemProps> = ({
  id,
  text,
  side,
  isSelected,
  isConnected,
  isCorrect,
  isWrong,
  onClick,
}) => {
  const getClassName = () => {
    let className = `match-item match-item-${side}`;
    if (isSelected) className += " match-item-selected";
    if (isConnected) className += " match-item-connected";
    if (isCorrect) className += " match-item-correct";
    if (isWrong) className += " match-item-wrong";
    return className;
  };

  return (
    <div
      className={getClassName()}
      onClick={onClick}
      data-item-id={id}
    >
      <span className="match-item-text">{text}</span>
    </div>
  );
};
