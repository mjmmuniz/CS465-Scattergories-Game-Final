// coordinates and tracks current state
// listens for updates over the socket and passes the state to the views

import { useState, useEffect } from 'react';
import { socket } from './Socket';
import Home from './views/Home';
import Lobby from './views/Lobby';
import Voting from './pages/voting';
import Results from './pages/results';
import './styles/styles.css';
import './styles/header.css';
import './styles/home.css';
import './styles/instructions.css';
import './styles/lobby.css';
import './styles/dice.css';

export default function App() {
  const [view, setView] = useState('results'); // home, lobby, gameplay, voting, results
  const [room, setRoom] = useState(null);
  const [roomCode, setRoomCode] = useState(null);
  const [roomError, setRoomError] = useState(null);
  const [roundScores, setRoundScores] = useState(null);

  // socket events
  useEffect(() => {
    const handleRoomUpdated = (updatedRoom) => { // updatedRoom emitted from lobbyManager.js
      setRoomError(null);
      setRoom(updatedRoom);
      setRoomCode(updatedRoom.code);

      if (updatedRoom.phase === 'lobby') {
        setView('lobby');
      } else if (updatedRoom.phase === 'gameplay') {
        setView('gameplay');
      } else if (updatedRoom.phase === 'voting') {
        setView('voting');
      } else if (updatedRoom.phase === 'results') {
        setView('results');
      }
    };

    const handleRoomError = ({ message } = {}) => {
      setRoomError(message || 'something went wrong in the lobby');
    };

    socket.on('room_updated', handleRoomUpdated);
    socket.on('room_error', handleRoomError);

    return () => {
      socket.off('room_updated', handleRoomUpdated);
      socket.off('room_error', handleRoomError);
    };
  }, []);

  // handles joining a room and switching to lobby
  // passes state to Home.jsx
  const handleRoomJoined = ({ roomCode: joinedCode, room: initialRoom }) => {
    setRoomCode(joinedCode);
    setRoom(initialRoom);
    setView('lobby');
  };

  // view is set to home
  let currView = <Home onRoomJoined={handleRoomJoined} />;

  // view is lobby and room exists
  if (view === 'lobby' && room) {
    currView = (
      <Lobby room={room} roomCode={roomCode} currSocketId={socket.id} />
    );
  }

  
// showing categories for gameplay 
  if (view === 'gameplay' && room) {
    currView = (
      <div>
        <h1>Gameplay</h1>
        <h2>Categories</h2>

	{!room.categories || room.categories.length === 0 ? (
		<p>Sorry, the categories could not be loaded... try loading a new room!</p>
	) : (
		room.categories.map(({ theme, item }) => (
			<p key={theme}> {item} </p>
		))
	)}
      </div>
    );
  }
  if (view === 'voting') {
    currView = (
      <Voting
        onFinish={(points) => {
          setRoundScores(points);
          setView('results');
        }}
      />
    );
  }
  if (view === 'results') {
    currView = (
      <Results room={room} currSocketId={socket.id} roundScores={roundScores} onBackToLobby={() =>{
        setRoundScores(null);
        setView('lobby');
      }} />
    );
  }
  
  // passing handleRoomJoined function as a prop to Home
  return (
    <div>
      {currView}
      {roomError && <p role='alert'>{roomError}</p>}
    </div>
  );
}
