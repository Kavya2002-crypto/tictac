import React, { useState, useEffect } from "react";
import Board from "./components/Board";
import ResultModal from "./components/ResultModal";

// chance if winning rows and cols
const WIN_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], //rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8],//cols
  [0, 4, 8], [2, 4, 6] //dg
];

// local storage 
const STORAGE_KEY = "ttt_scores";

function App() {

  // keep track of 9 squares

  // board=> hold current X/O
  //setBoard => used to update the board when a player clicks a box
  const [board, setBoard] = useState(Array(9).fill(null)); //creates empty arr with length 9
  // .fill(null) // fill all with null

  // track whose turn is next
  const [isXNext, setIsXNext] = useState(true); //true X turn , false O turn

  const [winnerInfo, setWinnerInfo] = useState(null); // { winner: 'X'|'O'|'tie', combo: [0,1,2], [3,4,5] | null }

  const [scores, setScores] = useState({ X: 0, O: 0, ties: 0 }); //keep total scores

  // load scores from localStorage
  useEffect(() => {
    // Convert the scores object into a string
    const scoresString = JSON.stringify(scores);

    // Save the string in the localstorage as key name STORAGE_KEY
    localStorage.setItem(STORAGE_KEY, scoresString);
  }, [scores]); // Runs every time the scores change



 // check winner whenever board changes
useEffect(() => {
  // Function to check if someone won or if it's a tie
  const checkWinner = () => {
    // Loop through all possible winning lines
    for (let i = 0; i < WIN_COMBOS.length; i++) {
      const [a, b, c] = WIN_COMBOS[i];

      // If all three squares are the same and not empty, we have a winner
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], combo: [a, b, c] }; // X or O won
      }
    }


      // Check for tie: all squares are filled
      let isTie = true; // assume tie
      for (let i = 0; i < board.length; i++) {
        if (!board[i]) { // if any square is empty
          isTie = false; // not a tie
          break;         // stop checking
        }
      }

      if (isTie) {
        return { winner: "tie", combo: null };
      }


      // No winner yet
      return null;
    };

    // Call the function and store the result
    const result = checkWinner();

    // If we have a winner or tie, update state
    if (result) {
      setWinnerInfo(result);

      // Update scores
      if (result.winner === "tie") {
        // if tie add 1 point to tie
        setScores(currentScore => ({ ...currentScore, ties: currentScore.ties + 1 }));
      } else {
        setScores(currentScore => ({ ...currentScore, [result.winner]: currentScore[result.winner] + 1 }));
      }
    }
  }, [board]);

  // when score changes , update the scores in local storage using useEffect


// Handle click on a square
const handleSquareClick = (squareIndex) => {
  // If the square is already filled or the game is over, do nothing
  if (board[squareIndex] || winnerInfo) {  //board[squareindex] => return true if x or o present
    return;
  }
  // check whose turn
    const currentMark = isXNext ? "X" : "O";

  // new copy of board
    const newBoard = [...board];

    // fill that clicked square with x or o depend on isxnext
    newBoard[squareIndex] = currentMark;
    setBoard(newBoard);

    // Switch turn to the other player !isNext means opposite of current turn
    setIsXNext(!isXNext);
  };

  //only reset board not scores
  const resetBoard = () => {
    setBoard(Array(9).fill(null)); //empty all squares
    setWinnerInfo(null); //remove winner
    setIsXNext(true); // x will start 
  };
   

  const resetAll = () => {
    resetBoard(); //clr board first
    setScores({ X: 0, O: 0, ties: 0 }); //set scores to zero
    try { 
      localStorage.removeItem(STORAGE_KEY); 

    } catch {error }
  };

  return (
   <div className="app">
    {/* Title */}
    <h1>Tic Tac Toe</h1>


      
    {/* Board and stats container */}
    <div className="board-and-stats">

 {/* The game board */}
      <Board 
        board={board}                 // pass current board state
        onClick={handleSquareClick}   // handle square clicks
        highlight={winnerInfo?.combo} // highlight winning squares
      />
            
      {/* Scores and controls */}
      <div className="stats">
        {/* Show scores */}
        <div>Player X: {scores.X}</div>
        <div>Player O: {scores.O}</div>
        <div>Ties: {scores.ties}</div>

           {/* Buttons */}
        <div className="controls">
          <button className="btnreset" onClick={resetBoard}>Reset Board</button>
          <button className="btnreset" onClick={resetAll}>Reset Scores</button>
        </div>

          {/* Show whose turn it is */}
        <div>Turn: {isXNext  ? "X" : "O"}</div>
      </div>
    </div>

       {/* Show winner modal if game is over */}
    {winnerInfo && (
      <ResultModal 
        winner={winnerInfo.winner} 
        onReset={resetBoard} 
      />
    )}

    </div>
  );
}

export default App;
