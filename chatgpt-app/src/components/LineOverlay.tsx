import React, { useEffect, useRef, useState } from "react";
import { Connection } from "../game/types";
import "./LineOverlay.css";

interface LineOverlayProps {
  connections: Connection[];
  leftItems: Array<{ id: string; element: HTMLElement | null }>;
  rightItems: Array<{ id: string; element: HTMLElement | null }>;
  selectedLeftId: string | null;
  mousePosition: { x: number; y: number } | null;
  boardRef: React.RefObject<HTMLDivElement>;
}

export const LineOverlay: React.FC<LineOverlayProps> = ({
  connections,
  leftItems,
  rightItems,
  selectedLeftId,
  mousePosition,
  boardRef,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Update dimensions on resize
  useEffect(() => {
    const updateDimensions = () => {
      if (boardRef.current) {
        const rect = boardRef.current.getBoundingClientRect();
        setDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, [boardRef]);

  // Get anchor point for an item
  const getAnchorPoint = (
    item: { id: string; element: HTMLElement | null },
    side: "left" | "right"
  ): { x: number; y: number } | null => {
    if (!item.element || !boardRef.current) return null;

    const itemRect = item.element.getBoundingClientRect();
    const boardRect = boardRef.current.getBoundingClientRect();

    const x =
      side === "left"
        ? itemRect.right - boardRect.left
        : itemRect.left - boardRect.left;
    const y = itemRect.top - boardRect.top + itemRect.height / 2;

    return { x, y };
  };

  // Generate SVG path for a connection
  const generatePath = (
    start: { x: number; y: number },
    end: { x: number; y: number }
  ): string => {
    const dx = Math.max(80, Math.abs(end.x - start.x) * 0.3);
    const x1 = start.x + dx;
    const y1 = start.y;
    const x2 = end.x - dx;
    const y2 = end.y;

    return `M ${start.x} ${start.y} C ${x1} ${y1}, ${x2} ${y2}, ${end.x} ${end.y}`;
  };

  // Render connection lines
  const renderConnections = () => {
    return connections.map((conn, index) => {
      const leftItem = leftItems.find((item) => item.id === conn.leftId);
      const rightItem = rightItems.find((item) => item.id === conn.rightId);

      if (!leftItem || !rightItem) return null;

      const startPoint = getAnchorPoint(leftItem, "left");
      const endPoint = getAnchorPoint(rightItem, "right");

      if (!startPoint || !endPoint) return null;

      const path = generatePath(startPoint, endPoint);

      return (
        <path
          key={`connection-${index}`}
          d={path}
          className="connection-line"
          strokeWidth="3"
          fill="none"
        />
      );
    });
  };

  // Render active drag line
  const renderDragLine = () => {
    if (!selectedLeftId || !mousePosition) return null;

    const leftItem = leftItems.find((item) => item.id === selectedLeftId);
    if (!leftItem) return null;

    const startPoint = getAnchorPoint(leftItem, "left");
    if (!startPoint) return null;

    const endPoint = mousePosition;
    const path = generatePath(startPoint, endPoint);

    return (
      <path
        d={path}
        className="drag-line"
        strokeWidth="3"
        fill="none"
        strokeDasharray="5,5"
      />
    );
  };

  if (dimensions.width === 0 || dimensions.height === 0) {
    return null;
  }

  return (
    <svg
      ref={svgRef}
      className="line-overlay"
      width={dimensions.width}
      height={dimensions.height}
    >
      {renderConnections()}
      {renderDragLine()}
    </svg>
  );
};
