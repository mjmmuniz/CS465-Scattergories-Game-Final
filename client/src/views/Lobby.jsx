// lobby screen to see active players and key letter

import { useState } from 'react';
import { socket } from '../Socket';
import AlphabetDie from '../components/AlphabetDie';
import ClickButton from '../components/ClickButton';

export default function Lobby({ room, roomCode, currSocketId }) {
    const currPlayer = room.players.find((p) => p.id === currSocketId);
    const isHost = Boolean(currPlayer?.isHost);
    const username = currPlayer?.username;

    const handleGetLetter = () => {
        if (!isHost) return;
        socket.emit('get_letter', { roomCode });
    };

    const handleReady = () => {
        socket.emit('ready_game', { roomCode });
    };

    const handleStart = () => {
        socket.emit('start_game', { roomCode });
    };

    

    return (
        <section>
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
        </section>
    );
}