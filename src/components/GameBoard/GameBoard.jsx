import { Stone } from "../Stone/Stone";

export const GameBoard = ({
  size,
  cells,
  onCellClick,
  disabled,
  currentPlayer,
}) => {
  return (
    <div className="game-board">
      <div
        classname="board-grid"
        style={{
          gridTemplateColumns: `repeat(${size}, 1fr)`,
          gridTemplateRows: `repeat(${size}, 1fr)`,
        }}
      >
        {cells.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className="board-cell"
              onClick={() => !disabled && onCellClick(colIndex, rowIndex)}
            >
              {cell && <Stone color={cell} />}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
