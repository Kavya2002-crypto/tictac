import React from "react";

export default function ResultModal({ winner, onReset }) {
  const message = winner === "tie" ? "It's a Tie!" : `Winner: ${winner}`;
  return (
    <div className="modal">
      <div className="modal-content">
        <h2 className="modal-title">{message}</h2>
        <button className="modal-btn" onClick={onReset}>Reset Board</button>
      </div>
    </div>
  );
}
