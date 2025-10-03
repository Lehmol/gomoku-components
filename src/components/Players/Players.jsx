import { Stone } from "../Stone/Stone";

export const Players = ({ players, currentPlayer, winner }) => {
  return (
    <div className="players">
      {players.map((player) => (
        <div
          key={player.id}
          className={`player-card ${
            currentPlayer === player.id ? "active" : ""
          } ${winner === player.id ? "winner" : ""}`}
        >
          <div className="player-info">
            <div className="player-name">{player.name}</div>
            <div className="player-color">
              <Stone color={player.color} />
            </div>
          </div>
          {currentPlayer === player.id && (
            <div className="player-turn">Your turn</div>
          )}
          {winner === player.id && <div className="player-winner">Winner!</div>}
        </div>
      ))}
    </div>
  );
};
