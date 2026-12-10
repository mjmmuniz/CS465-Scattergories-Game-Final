//this file uses fake data but will changed to real data afterwards
export const round = {
  letter: "B",
  currentPlayerId: "pp1",
  players: [
    { id: "pp1", username: "maria" },
    { id: "pp2", username: "brie" },
    { id: "pp3", username: "van" },
    { id: "pp4", username: "ellie" },
  ],
  categories: [
    {
      id: 1,
      name: "A fruit",
      answers: [
        { playerId: "pp1", words: ["banana"] },
        { playerId: "pp2", words: ["banana"] },
        { playerId: "pp3", words: ["bb"] },
        { playerId: "pp4", words: ["blood orange"] },
      ],
    },
    {
      id: 2,
      name: "A city",
      answers: [
        { playerId: "pp1", words: ["boston"] },
        { playerId: "pp2", words: ["bali"] },
        { playerId: "pp3", words: ["baecelona"] },
        { playerId: "pp4", words: ["budapest"] },
      ],
    },
  ],
};

export const scores = [
  { playerId: "pp1", username: "maria", points: 14 },
  { playerId: "pp2", username: "brie", points: 21 },
  { playerId: "pp3", username: "van", points: 6 },
  { playerId: "pp4", username: "ellie", points: 2 },
];
