// lobby screen to see active players, key letter, and ready up / start game

import { useEffect, useState } from 'react';
import { socket } from '../Socket';
import AlphabetDie from '../components/AlphabetDie';
import ClickButton from '../components/ClickButton';
import Header from '../components/Header';

export default function Lobby({ room, roomCode, currSocketId }) {
    const currPlayer = room.players.find((p) => p.id === currSocketId); // current player id
    const isHost = Boolean(currPlayer?.isHost);                         // if the current player is the host or not
    const isReady = Boolean(currPlayer?.isReady);                       // if the current player has ready upped or not
    const [errorMessage, setErrorMessage] = useState('');               // sets error message
    const [isRolling, setIsRolling] = useState(false);                  // sets dice roll

    // handles lobby errors through event listener
    useEffect(() => {
        const handleLobbyError = ({ message } = {}) => {
            setErrorMessage(message || 'error in lobby');
        };

        socket.on('lobby_error', handleLobbyError);

        return () => {
            socket.off('lobby_error', handleLobbyError);
        }
    }, []);

    // only valid if current player is host
    // get_letter event is sent to lobbyManager.js with room code
    const handleGetLetter = () => {
        if (!isHost) return;
        setErrorMessage('');
        socket.emit('get_letter', { roomCode })
    }

    // only valid if current player has not ready upped
    // ready_game event is sent to lobbyManager.js with room code
    const handleReady = () => {
        if (isReady) return;
        setErrorMessage('');
        socket.emit('ready_game', { roomCode });
    }

    // only valid if current player is host
    // start_game event is sent to lobbyManager.js with room code
    const handleStart = () => {
        if (!isHost) return; 
        setErrorMessage('');
        socket.emit('start_game', { roomCode });
    }

    // lobby page view with active player list, game letter, room code, and button to ready up / start game
    return (
        <main>
            <div className='lobby-container'>
                <div className='top-btn-gap'></div>
                <Header />
                <div className='player-list'>
                    <span className='player-list-title'>Players</span>
                    <ul className='player-list-players'>
                        {room.players.map((player) => (
                            <li key={player.id}>
                                <strong>{player.username}</strong>{' '}
                                {player.isHost && <strong>(host)</strong>}{' '}
                                <span>{player.isReady ? 'is ready' : 'is not ready'}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className='letter-dice'>
                    <span onAnimationEnd={() => setIsRolling(false)}>
                        <AlphabetDie 
                            letter={room.letter} 
                            isRolling={isRolling} 
                        />
                    </span>
                    <br/>
                    {isHost && (
                        <ClickButton
                            label={'Get new letter'}
                            type={'button'}
                            onClick={() => {
                                setErrorMessage('');
                                setIsRolling(true);
                                handleGetLetter();
                            }}
                            className={'button reroll-btn'}
                        />
                    )}
                </div>
                <div className='start-btn'>
                    {!isHost && !isReady && (
                        <ClickButton
                            label={'Ready'}
                            type={'button'}
                            onClick={() => {
                                setErrorMessage('');
                                handleReady();
                            }}
                            className={'button lobby-start-btn'}
                        />
                    )}
                    {isHost && (
                        <ClickButton
                            label={'Start game'}
                            type={'button'}
                            onClick={() => {
                                setErrorMessage('');
                                handleStart();
                            }}
                            className={'button lobby-start-btn'}
                        /> 
                    )}
                    <br/>
                    {errorMessage && <p role='alert'>{errorMessage}</p>}
                </div>
                <div className='game-code'>
                    <span> Game code: {roomCode}</span>
                </div>
            </div>
        </main>
    );
}
