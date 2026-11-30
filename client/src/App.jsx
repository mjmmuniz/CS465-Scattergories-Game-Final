// coordinates and tracks current state
// listens for updates over the socket and passes the state to the views

import { useState, useEffect } from 'react';
import './styles/App.css';
import { socket } from './Socket';
import Home from './views/Home';
import Lobby from './views/Lobby';

export default function App() {
  const [view, setView] = useState('home'); // home, lobby, gameplay, voting, results
  const [room, setRoom] = useState(null);
  const [roomCode, setRoomCode] = useState(null);

  // socket events
  useEffect(() => {
    const handleRoomUpdated = (updatedRoom) => { // updatedRoom emitted from lobbyManager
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

    socket.on('room_updated', handleRoomUpdated);
    return () => {
      socket.off('room_updated', handleRoomUpdated);
    };
  }, []);

  // joining a room and switching to lobby
  const handleRoomJoined = ({ roomCode: joinedCode, room: initialRoom }) => {
    setRoomCode(joinedCode);
    setRoom(initialRoom);
    setView('lobby');
  };

  if (view === 'lobby' && room) {
    return (
      <Lobby
        room={room}
        roomCode={roomCode}
        currSocketId={socket.id}
      />
    );
  }

  // passing handleRoomJoined function as a prop to Home
  return (
    <Home onRoomJoined={handleRoomJoined} />
  ); 

}
