import Cell from "./Cell";

export default function Board({ board, onCellClick, winningLine }){

return(
    <div className="board">
        {board.map((cell, index) => (
          

          <Cell 
          key = {index}
          value={cell}
          onClick={() => onCellClick(index)}
          isWinning={winningLine.includes(index)}
          />



        ))}
        
      </div>
    );
}