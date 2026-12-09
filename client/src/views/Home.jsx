// home screen to create a game, join a game, and see instructions

import { useEffect, useState } from 'react';
import { socket } from '../Socket';
import Header from '../components/Header';
import ClickButton from '../components/ClickButton';
import SubmitButton from '../components/SubmitButton';
import { socket } from '../Socket';
import '../styles/styles.css';
import BackButton from '../components/BackButton';

export default function Home({ onRoomJoined }) {
    const [createGame, setCreateGame] = useState(false);                // sets create game view
    const [joinGame, setJoinGame] = useState(false);                    // sets join game view
    const [showInstructions, setShowInstructions] = useState(false);    // sets instructions view
    const [username, setUsername] = useState('');                       // sets usernames
    const [roomCode, setRoomCode] = useState('');                       // sets room code
    const [errorMessage, setErrorMessage] = useState('');               // sets error message
   
    // handles rooms being joined through event listener
    useEffect(() => {
        const handleRoomJoined = ({ roomCode, room }) => {
            console.log('room joined');
            setErrorMessage('');
            if (onRoomJoined) {
                // executes handleRoomJoined function in App.jsx
                onRoomJoined({ roomCode, room });
            }
        };

        // handles room error messages
        const handleRoomError = ({ message }) => {
            setErrorMessage(message || 'Unable to enter room.');
        };

        // listens for events from lobbyManager.js
        socket.on('room_joined', handleRoomJoined);
        socket.on('room_error', handleRoomError);
        
        return () => {
            socket.off('room_joined', handleRoomJoined);
            socket.off('room_error', handleRoomError);
        }
    }, [onRoomJoined]);

    // create room info is gathered
    // create_room event is sent to lobbyManager.js with username
    const handleCreate=(e) => {
        e.preventDefault();
        setErrorMessage('');
        console.log('socket state: ', socket.connected, socket.id);
        socket.emit('create_room', { username });
    };

    // join room info is gathered
    // join_room event is sent to lobbyManager.js with username and room code
    const handleJoin=(e) => {
        e.preventDefault();
        setErrorMessage('');
        socket.emit('join_room', { username, roomCode });
    };

    // instructions view is displayed while true
    if (showInstructions) {
        return (
            <div className='instructions-container'>
                <BackButton
                    label={'< Back'}
                    onClick={() => {
                        setErrorMessage('');
                        setShowInstructions(false);
                    }}
                    className={'back-btn'}
                />
                <Header />
                <div className='instructions'>
                    <h1 className='instructions-h1'>How to play</h1>
                    <h2 className='instructions-h2'>1. Create/join a game</h2>
                    <p className='instructions-p'>Enter your username and the 4 digit game code to join an existing room</p>
                    <h2 className='instructions-h2'>2. Determine game letter</h2> 
                    <p className='instructions-p'>The game letter to be used for the round will be displayed in the lobby</p>
                    <p className='instructions-p'>The host is able to re-roll for a different letter</p>
                    <h2 className='instructions-h2'>3. Begin gameplay</h2>
                    <p className='instructions-p'>Once all players are ready, the host can start the game</p>
                    <p className='instructions-p'>Everyone will have 3 minutes to enter unique answers that fit into the 12 provided categories and begin with the game letter</p>
                    <h2 className='instructions-h2'>4. Vote</h2>
                    <p className='instructions-p'>Vote on whether or not the other player's answers are valid</p>
                    <p className='instructions-p'>Valid answers must 
                        <ul>
                            <li>Start with the game letter (excluding articles like a/an/the)</li>
                            <li>Fit into the corresponding category</li>
                            <li>Not match anyone else's answer for that category</li>
                        </ul>
                    </p>
                    <p className='instructions-p'>An answer may only be used once in a round for each player</p>
                    <p className='instructions-p'>Each majority voted valid answer gets 1 point</p>
                </div>
            </div>
        );
    }

    // create game view is displayed while true
    if (createGame) {
        return (
            <div className='create-container'>
                <BackButton
                    label={'< Back'}
                    onClick={() => {
                        setErrorMessage('');
                        setCreateGame(false)
                    }}
                    className={'back-btn'}
                />
                <Header />
                <form onSubmit={handleCreate} className='create-prompt'>
                    <input
                        type='text'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter username"
                        maxLength={20}
                        className='input-username'
                        required
                    />
                    <br />
                    <SubmitButton
                        label={'Create lobby'}
                        className='button create-lobby' 
                    />
                </form> 
                {errorMessage && <p role='alert'>{errorMessage}</p>}
            </div>
        );
    }

    // join game view is displayed while true
    if (joinGame) {
        return (
            <div className='join-container'>
                <Header />
                <BackButton
                    label={'< Back'}
                    onClick={() => {
                        setErrorMessage('');
                        setJoinGame(false)
                    }}
                    className={'back-btn'}
                />
               <form onSubmit={handleJoin} className='join-prompt'>
                    <input
                        type='text'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter username"
                        maxLength={20}
                        className='input-username'
                        required
                    />
                    <input
                        type='text'
                        value={roomCode}
                        onChange={(e) => setRoomCode(e.target.value)}
                        placeholder="Enter game code"
                        minLength={4} 
                        maxLength={4}
                        className='input-username'
                        required
                    />
                    <SubmitButton
                        label={'Join lobby'}
                        className='button join-game' 
                    />
                {errorMessage && <p role='alert'>{errorMessage}</p>}
                </form> 
            </div>
        );
    } 

    // home page view with options to create a game, join a game, or see instructions
    return (
        <main>
            <div className='home-container'>
               <div className='top-btn-gap'></div> 
                <Header />
                <div className='game-options'>
                <ClickButton
                    label='Create game'
                    type={'button'}
                    onClick={() => setCreateGame(true)}
                    className={'home-item button'}
                />
                <ClickButton
                    label={'Join game'}
                    type={'button'}
                    onClick={() => setJoinGame(true)}
                    className={'home-item button'}
                />
                </div>
                <BackButton
                    label={'How to play'}
                    onClick={() => {
                        setErrorMessage('');
                        setShowInstructions(true);
                    }}
                    className={'instructions-link'}
                />
            </div>
        </main> 
    );
}
