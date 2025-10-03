import { Stone } from "../Stone/Stone";
import styles from "./Gameboard.module.css";

export const GameBoard = ({ size, cells, onCellClick, disabled }) => {
  return (
    <div className={styles.gameBoard}>
      <div
        className={styles.boardGrid}
        style={{
          gridTemplateColumns: `repeat(${size}, 1fr)`,
          gridTemplateRows: `repeat(${size}, 1fr)`,
        }}
      >
        {cells.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className={styles.boardCell}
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
