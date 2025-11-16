import { useState, useEffect } from "react";
import "./App.css";
import Board from "./components/Board";
import checkWinner from "./utils/checkWinner";
import { getBestMove } from "./hooks/useBot";









export default function App() {



  const evenement = useState(Array(9).fill(null));
  const board = evenement[0];
  const setBoard = evenement[1];
  const joueur = useState("X");
  const player = joueur[0];
  const setPlayer = joueur[1];
  const result = checkWinner(board);
  const winner = result.winner;
  const winningLine = result.line;
  const estComplet = board.every(cell => cell !== null);

  function jouerBot()
  {
     const move = getBestMove(board, "O");
       if (move === null || winner) return;

    const newBoard = [...board];
    newBoard[move] = "O";


    setTimeout(() => {
      setBoard(newBoard);
      setPlayer("X")
  }, 300);
  }


useEffect(() => {
  if (player !== "O") return;
  if (winner) return;
  if (estComplet) return;

  jouerBot();
}, [player, winner, estComplet]);



function touch(index) {
  if (board[index] !== null || winner) return;

  const newBoard = [...board];
  newBoard[index] = player;
  setBoard(newBoard);
  setPlayer(player === "X" ? "O" : "X");

}

  function reset()
  {
    setBoard(Array(9).fill(null));
    setPlayer("X");
  }

  return (

    <div className="game">
      <h1>Morpion React</h1>
      {winner && <h2> Le joueur {winner} a gagné !</h2>}
      {estComplet && <h2>Match nul, appuyez sur Relancer</h2>}
      {!winner &&  !estComplet && <h2>Joueur actuel : {player}</h2>}
      <Board
      board = {board}
      onCellClick={touch}
      winningLine={winningLine}

     />
      <button onClick={()=> reset()}>Relancer</button>
    </div>
  );
}