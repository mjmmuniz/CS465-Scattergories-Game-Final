// lobby screen to see active players and key letter

import { socket } from '../Socket';
import AlphabetDie from '../components/AlphabetDie';
import ClickButton from '../components/ClickButton';
import Header from '../components/Header';

export default function Lobby({ room, roomCode, currSocketId }) {
    const currPlayer = room.players.find((p) => p.id === currSocketId);
    const isHost = Boolean(currPlayer?.isHost);
    const isReady = Boolean(currPlayer?.isReady);

    const handleGetLetter = () => {
        if (!isHost) return;
        socket.emit('get_letter', { roomCode })
    }

    const handleReady = () => {
        if (isReady) return;
        socket.emit('ready_game', { roomCode });
    }

    const handleStart = () => {
        if (!isHost) return; 
        socket.emit('start_game', { roomCode });
    }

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
                    <span><AlphabetDie letter={room.letter} /></span>
                    {isHost && (
                        <ClickButton
                            label={'Re-roll'}
                            type={'button'}
                            onClick={handleGetLetter}
                            className={''}
                        />
                    )}
                </div>
                
                <div className='start-btn'>
                    {!isHost && !isReady && (
                        <ClickButton
                            label={'Ready'}
                            type={'button'}
                            onClick={handleReady}
                            className={'button lobby-start-btn'}
                        />
                    )}

                    {isHost && (
                        <ClickButton
                            label={'Start game'}
                            type={'button'}
                            onClick={handleStart}
                            className={'button lobby-start-btn'}
                        /> 
                    )}
                </div>
                
                <div className='game-code'>
                    <span> Game code: {roomCode}</span>
                </div>

            </div>
        </main>
    );
}