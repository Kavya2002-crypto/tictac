import React from "react";
import Square from "./Square";

export default function Board({ board, onClick, highlight = null }) {
  return (
    <div className="board">
      {board.map((v, i) => {
        const isHighlighted = highlight?.includes(i);
        return (
          <Square
            key={i}
            value={v}
            onClick={() => onClick(i)}
            highlighted={isHighlighted}
          />
        );
      })}
    </div>
  );
}
