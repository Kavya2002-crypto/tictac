import React from "react";

export default function Square({ value, onClick, highlighted }) {
  return (
    <button
      className={`square ${highlighted ? "highlight" : ""}`}
      onClick={onClick}
      aria-label={`square-${value ?? "empty"}`}
    >
      <span className={`mark ${value ? "placed" : ""}`}>{value}</span>
    </button>
  );
}
