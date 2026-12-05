// coordinates and tracks current state
// listens for updates over the socket and passes the state to the views

import { useState, useEffect } from 'react';
import './styles/App.css';
import { socket } from './Socket';
import Home from './views/Home';
import Lobby from './views/Lobby';
import ClickButton from './components/ClickButton';
import './styles/styles.css';
//import { getRandomCategories } from '../database/roundtest.mjs';
import { getRandomCategories } from '../database/categories.mjs';

export default function App() {
  const [view, setView] = useState('home'); // home, lobby, gameplay, voting, results
  const [room, setRoom] = useState(null);
  const [roomCode, setRoomCode] = useState(null);
  const [roomError, setRoomError] = useState(null);

  // socket events
  useEffect(() => {
    const handleRoomUpdated = (updatedRoom) => { // updatedRoom emitted from lobbyManager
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

  // getting categories from the database
  const [randomCategories, setRandomCategories] = useState([]);
  useEffect(() => {
      if (view !== 'gameplay' || !room) return;

      async function loadCategories() {
          try {
              const categories = await getRandomCategories();
              setRandomCategories(categories);
          } catch (error) {
              console.error('There was an error loading the categories. ', error);
          }
      }
      loadCategories();
  }, [view, room]);

  // joining a room and switching to lobby
  const handleRoomJoined = ({ roomCode: joinedCode, room: initialRoom }) => {
    setRoomCode(joinedCode);
    setRoom(initialRoom);
    setView('lobby');
  };

  let currView = <Home onRoomJoined={handleRoomJoined} />;

  if (view === 'lobby' && room) {
    currView = (
      <Lobby
        room={room}
        roomCode={roomCode}
        currSocketId={socket.id}
      />
    );
  }

  if (view == 'gameplay' && room) {
    currView = (
      <div>
        <h1>Gameplay</h1>
	    <h2>Categories</h2>
	    /*
	    { randomCategories.map(({ theme, item }) => (
		    <p key={theme}> {theme}: {item} </p>
	    ))}
	    */
	    {randomCategories.length > 0 ? (
	      randomCategories.map((category, index) => (
		<p key={index}>
		  {category.theme}: {category.item}
		</p>
	      ))
	      ) : ( <p>No categories loaded yet.</p> )
	    }
      </div>
    );
  }
  // passing handleRoomJoined function as a prop to Home
  return (
    <div>
      {roomError && (
        <div role='alert'>
          <span>{roomError}</span>
          <ClickButton
            label={'dismiss'}
            type={'button'}
            onClick={() => setRoomError(null)}
            className={''}
          />
        </div>
      )}
      {currView}
    </div>
  ); 

}
