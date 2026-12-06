//sshows each players point after voiting
import { round } from "../mock/votingdata";
import "../styles/result.css";

export default function Results({ room, currSocketId, roundScores }) {
  console.log("roundScore:", roundScores);
  const players = room
    ? room.players
    : round.players.map((p) => ({
        id: p.id,
        username: p.username,
        score: roundScores ? roundScores[p.id] : 0,
      }));
  const myId = room ? currSocketId : round.currentPlayerId;
  const letter = room ? room.letter : round.letter;
  // const currentRound = room?.round ?? 1;

  //change this once you gave round info

  const ranked = [...players].sort((a, b) => b.score - a.score);

  return (
    <div className="results-page">
      <h1>Final Score</h1>
      <p className="results-letter">
        letter: <span>{letter}</span>
      </p>

      {ranked.map((player, i) => {
        const isMe = player.id === myId;
        const isWinner = i === 0;

        return (
          <div key={player.id} className={isMe ? "score-row me" : "score-row"}>
            <span className="rank">{i + 1}</span>
            <span className="avatar">
              {player.username.charAt(0).toUpperCase()}
            </span>
            <div className="player-info">
              <p className="player-name">
                {player.username}
                {isMe && <span className="you"> (you)</span>}
              </p>
              {isWinner && <span className="winner-tag"> Winner</span>}
            </div>
            <p className="points">
              {player.score} <small>pts</small>
            </p>
          </div>
        );
      })}

      {/* visuals for the leader boarde here */}
      <button type="button" className="results-button">
        Back Home
      </button>
    </div>
  );
}
