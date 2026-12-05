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
        //const allReady = room.players.length > 1 && room.players.every((player) => Boolean(player.isReady));
        //console.log('handling start', allReady);
        //if (!isHost || !allReady) return;
        if (!isHost) return; 
        console.log('didnt fail');
        socket.emit('start_game', { roomCode });
    }

    return (
        <section>
            <Header />
            <h1>Room {roomCode}</h1>
            <h2><AlphabetDie letter={room.letter} /></h2>
            {isHost && (
                <ClickButton
                    label={'Re-roll'}
                    type={'button'}
                    onClick={handleGetLetter}
                    className={''}
                />
            )}
            <h3>Active Players</h3>
            <ul>
                {room.players.map((player) => (
                    <li key={player.id}>
                        {player.username}{' '}
                        {player.isHost && <strong>(Host)</strong>}{' '}
                        <span>{player.isReady ? '- Ready' : '- Not ready'}</span>
                    </li>
                ))}
            </ul>

            {!isHost && !isReady && (
                <ClickButton
                    label={'Ready'}
                    type={'button'}
                    onClick={handleReady}
                    className={''}
                />
            )}

            {isHost && (
                <ClickButton
                    label={'Start game'}
                    type={'button'}
                    onClick={handleStart}
                    className={''}
                /> 
            )}
        </section>
    );
}