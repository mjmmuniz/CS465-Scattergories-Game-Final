//layout for the voting

import { useState } from "react";

export default function VoteCard({ words, username }) {
  const [vote, setVote] = useState({});
  const handleVote = (index, choice) => {
    setVote({ ...vote, [index]: choice });
  };
  // let badgetText = "Not voted";

  // if (vote === "valid") badgetText = "Valid";
  // if (vote === "invalid") badgetText = "Invalid";



  return (
    <div className="vote-card">
      <p className="vote-user">{username}</p>
      {words.map((word, i) =>{
        if(!word){
          return <p key={i} className="vote-blank">(blank)</p>
        }
        return (
          <div key={i} className="vote-row">
            <p className="vote-word">{word}</p>
            <div className="vote-buttons">
              <button type="button" className={vote[i] === 'valid' ? 'valid selected' : 'valid'} onClick={() => handleVote(i, 'valid')}>Valid</button>
              <button type="button" className={vote[i] === 'invalid' ? 'invalid selected' : 'invalid'} onClick={() => handleVote(i, 'invalid')}>Invalid</button>
            </div>
          </div>
        );
      })}
    </div>   
  );
}
