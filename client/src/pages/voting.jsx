//allows the players to vote on the answer in that specific category. 
// base case is that if there is no vote then it displayes that 
// but if there is one it changes it to either valid or invalid.
import VoteCard from "../components/votecard";
import { round } from "../mock/votingdata";
import "../styles/voting.css";
import { useState } from "react";

export default function Voting({ onFinish }) {
  
  const [categoryIndex, setCategoryIndex] = useState(0);
  const category = round.categories[categoryIndex];
  const isLast = categoryIndex === round.categories.length - 1;

  const handleSubmit = () => {
    if (isLast) {
      onFinish();
      return;
    }
    setCategoryIndex(categoryIndex + 1);
  };
  //only shows other players answers
  const otherAnswers = category.answers.filter((answer) => {
    if (answer.playerId === round.currentPlayerId) {
      return false;
    } else return true;
  });

  const getUserName = (playerId) => {
    const player = round.players.find((p) => {
      if (p.id === playerId) {
        return true;
      } else return false;
    });
    if (!player) {
      return "unknown player";
    } else return player.username;
  };

  return (
    <div className="voting-page">
      <h1>Voting</h1>
      <p className="voting-subtitle">Vote on the other players' answers</p>

      <h2 className="category-title">
        <span className="category-number">
          {round.categories.indexOf(category) + 1}
        </span>
        {category.name}
      </h2>

      {otherAnswers.map((answer) =>
        <VoteCard key={`${category.id}-${answer.playerId}`} username={getUserName(answer.playerId)} words={answer.words}/>
      )}

      <button type="button" className="submit-button" onClick={handleSubmit}>
        {isLast ? "see results" : "Submit votes"}
      </button>
    </div>
  );
}
