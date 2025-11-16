/*export function getBotMove(board) {
  const emptyCells = board
    .map((cell, index) => (cell === null ? index : null))
    .filter(index => index !== null);

  if (emptyCells.length === 0) return null;

  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  return emptyCells[randomIndex];
}*/

import checkWinner from "../utils/checkWinner";

function minimax(board, player) {
  const winner = checkWinner(board).winner;

  if (winner === "O") return 10;
  if (winner === "X") return -10;
  if (board.every(cell => cell !== null)) return 0;

  const opponent = player === "O" ? "X" : "O";
  let bestScore = player === "O" ? -Infinity : Infinity;

  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      const newBoard = [...board];
      newBoard[i] = player;

      const score = minimax(newBoard, opponent);

      if (player === "O") {
        bestScore = Math.max(bestScore, score);
      } else {
        bestScore = Math.min(bestScore, score);
      }
    }
  }

  return bestScore;
}


export function getBestMove(board) {
  let bestScore = -Infinity;
  let bestMove = null;

  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      const newBoard = [...board];
      newBoard[i] = "O";

      const score = minimax(newBoard, "X");

      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }

  return bestMove;
}
