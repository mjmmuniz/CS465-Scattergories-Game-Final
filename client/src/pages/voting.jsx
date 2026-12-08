//allows the players to vote on the answer in that specific category.
// base case is that if there is no vote then it displayes that
// but if there is one it changes it to either valid or invalid.
import VoteCard from "../components/votecard";
import { round } from "../mock/votingdata";
import "../styles/voting.css";
import calculateScores from "../utils/scoring";
import { useState } from "react";

export default function Voting({ onFinish }) {
  const [categoryIndex, setCategoryIndex] = useState(0);
  const category = round.categories[categoryIndex];
  const isLast = categoryIndex === round.categories.length - 1;

  const [allVotes, setAllVotes] = useState({});

  const getVotes = (playerId) => {
    const categoryVotes = allVotes[category.id];
    if (!categoryVotes || !categoryVotes[playerId]) {
      return {};
    }
    return categoryVotes[playerId];
  };

  //saing the vote
  const handleVote = (playerId, index, choice) => {
    const categoryVotes = allVotes[category.id] || {};
    setAllVotes({
      ...allVotes,
      [category.id]: {
        ...categoryVotes,
        [playerId]: { ...getVotes(playerId), [index]: choice },
      },
    });
  };

  const handleSubmit = () => {
    if (isLast) {
      const points = calculateScores(round.categories, allVotes, round.players);
      onFinish(points);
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
      <p className="voting-subtitle">Choose whether the answer below fit the category.</p>
      <div className="voting-instruction">
        <p>
          An answer is <strong>valid</strong> is it fits the category and starts with the letter <strong>{round.letter}</strong>
        </p>
        <p>Vote on every answer before submitting</p>
      </div>

      <h2 className="category-title">
        <span className="category-number">
          {round.categories.indexOf(category) + 1}
        </span>
        {category.name}
      </h2>

      {otherAnswers.map((answer) => (
        <VoteCard
          key={`${category.id}-${answer.playerId}`}
          username={getUserName(answer.playerId)}
          words={answer.words}
          votes={getVotes(answer.playerId)}
          onVote={(index, choice) => handleVote(answer.playerId, index, choice)}
        />
      ))}

      <button type="button" className="submit-button" onClick={handleSubmit}>
        {isLast ? "see results" : "Submit votes"}
      </button>
    </div>
  );
}
