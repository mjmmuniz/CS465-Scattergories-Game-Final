//colling points for all playerr each answer is 1 points and blank answers are 0
export default function calculateScores(categories, allVotes, players) {
  const points = {};
  players.forEach((player) => {
    points[player.id] = 0;
  });

  categories.forEach((category) => {
    const categoryVotes = allVotes[category.id] || {};

    category.answers.forEach((answer) => {
      const playerVotes = categoryVotes[answer.playerId] || {};

      answer.words.forEach((word, i) => {
        if (!word) {
          return;
        }
        if (playerVotes[i] === "invalid") {
          return;
        }
        points[answer.playerId] += 1;
      });
    });
  });
  return points;
}
