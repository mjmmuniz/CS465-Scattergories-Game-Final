//sshows each players point after voiting
import { round, score } from "../mock/votingdata";
import "../styles/voting.css";

export default function Results(){
    const ranked = [...score].sort((a, b) => b.points - a.points);

    return (
        <div className="voting-page">
            <h1>Result</h1>

            {ranked.map((player, i) => (
                <div key={player.playerId} className="vote-card">
                    <p className="vote-word">
                        {i + 1}. {player.username}
                        {player.playerId === round.currentPlayerId ? "(you)" : ""}
                    </p>
                    <p className="vote-user">{player.points} pts</p>
                </div>
            ))}

            {/* visuals for the leader boarde here */}
            <button type="button" className="submit-button">Plya again</button>
            <button type="button">Exit</button>
        </div>
    );
}