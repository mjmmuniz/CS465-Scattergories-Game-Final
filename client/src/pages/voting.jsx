//allows the players to vote on the answer in that specific category.
// base case is that if there is no vote then it displayes that
// but if there is one it changes it to either valid or invalid.
import VoteCard from "../components/votecard";
import { round } from "../mock/votingdata";
import "../styles/voting.css";
import calculateScores from "../utils/scoring";
import { useState } from "react";
import Timer from "../components/timer";

export default function Voting({ onFinish }) {
  // const [categoryIndex, setCategoryIndex] = useState(0);
  // const category = round.categories[categoryIndex];
  // const isLast = categoryIndex === round.categories.length - 1;

  const [allVotes, setAllVotes] = useState({});

  const getVotes = (categoryId, playerId) => {
    const categoryVotes = allVotes[categoryId];
    if (!categoryVotes || !categoryVotes[playerId]) {
      return {};
    }
    return categoryVotes[playerId];
  };

  //saving the vote
  const handleVote = (categoryId, playerId, index, choice) => {
    const categoryVotes = allVotes[categoryId] || {};
    setAllVotes({
      ...allVotes,
      [categoryId]: {
        ...categoryVotes,
        [playerId]: { ...getVotes(categoryId, playerId), [index]: choice },
      },
    });
  };

  const handleSubmit = () => {
    const points = calculateScores(round.categories, allVotes, round.players);
    onFinish(points);
  };

  //only shows other players answers
  const getOtherAnswers = (category) => category.answers.filter((answer) => {
    if (answer.playerId === round.currentPlayerId) {
      return false;
    } else return true;
  });

  const getUserName = (playerId) => {
    const player = round.players.find((p) => p.id === playerId);
    if (!player) {
      return "unknown player";
    } else return player.username;
  };
  const SECONDS_PER_ANSWER = 10;
  const answerCount = round.categories.reduce(
    (total, category) => total + getOtherAnswers(category).length,
    0,
  );
  const votingSeconds = answerCount * SECONDS_PER_ANSWER;
  return (
    <div className="voting-page">
      <h1>Voting</h1>
      <p className="voting-subtitle">
        Choose whether the answer below fit the category.
      </p>
      <Timer seconds={votingSeconds} onTimeUp={handleSubmit} />
      <div className="voting-instructions">
        <p>
          An answer is <strong>valid</strong> is it fits the category and starts
          with the letter <strong>{round.letter}</strong>
        </p>
        <p>Vote on every answer before submitting</p>
      </div>
      {round.categories.map((category, i) => (
        <section key={category.id} className="category-section">
          <h2 className="category-title">
            <span className="category-number">{i + 1}</span>
            {category.name}
          </h2>
          {getOtherAnswers(category).map((answer) => (
            <VoteCard
              key={`${category.id}-${answer.playerId}`}
              username={getUserName(answer.playerId)}
              words={answer.words}
              votes={getVotes(category.id, answer.playerId)}
              onVote={(index, choice) =>
                handleVote(category.id, answer.playerId, index, choice)
              }
            />
          ))}
        </section>
      ))}

      <button type="button" className="submit-button" onClick={handleSubmit}>
        Submit votes
      </button>
    </div>
  );
}
