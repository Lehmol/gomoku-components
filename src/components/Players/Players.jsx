import { Stone } from "../Stone/Stone";
import styles from "./Players.module.css";

export const Players = ({ players, currentPlayer, winner }) => {
  return (
    <div className={styles.players}>
      {players.map((player) => (
        <div
          key={player.id}
          className={`${styles.playerCard} ${
            currentPlayer === player.id ? styles.active : ""
          } ${winner === player.id ? styles.winner : ""}`}
        >
          <div className={styles.playerInfo}>
            <div className={styles.playerName}>{player.name}</div>
            <div className={styles.playerColor}>
              <Stone color={player.color} />
            </div>
          </div>
          {currentPlayer === player.id && (
            <div className={styles.playerTurn}>Your turn</div>
          )}
          {winner === player.id && (
            <div className={styles.playerWinner}>Winner!</div>
          )}
        </div>
      ))}
    </div>
  );
};
