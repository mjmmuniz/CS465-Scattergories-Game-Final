// home screen to create a game, join a game, and see instructions

import { useEffect, useState } from 'react';
import Header from '../components/Header';
import ClickButton from '../components/ClickButton';
import SubmitButton from '../components/SubmitButton';
import { socket } from '../Socket';

import { IoIosArrowBack } from 'react-icons/io';
import BackButton from '../components/BackButton';

export default function Home({ onRoomJoined }) {
    const [createGame, setCreateGame] = useState(false);
    const [joinGame, setJoinGame] = useState(false);
    const [showInstructions, setShowInstructions] = useState(false);
    const [username, setUsername] = useState('');
    const [roomCode, setRoomCode] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
   
    useEffect(() => {
        const handleRoomJoined = ({ roomCode, room }) => {
            console.log('room joined');
            setErrorMessage('');
            if (onRoomJoined) {
                // executes handleRoomJoined function in App.jsx
                onRoomJoined({ roomCode, room });
            }
        };

        const handleRoomError = ({ message }) => {
            setErrorMessage(message || 'Unable to enter room.');
        };

        socket.on('room_joined', handleRoomJoined);
        socket.on('room_error', handleRoomError);
        
        return () => {
            socket.off('room_joined', handleRoomJoined);
            socket.off('room_error', handleRoomError);
        }
    }, [onRoomJoined]);

    //create info is gathered
    const handleCreate=(e) => {
        e.preventDefault();
        setErrorMessage('');
        console.log('socket state: ', socket.connected, socket.id);
        socket.emit('create_room', { username });
    };

    const handleJoin=(e) => {
        e.preventDefault();
        setErrorMessage('');
        socket.emit('join_room', { username, roomCode });
    };

    if (showInstructions) {
        return (
            <div>
                <h2>Instructions</h2>
                <p>... ... ...</p>
                <ClickButton
                    label={'Back'}
                    type={'reset'}
                    onClick={() => {
                        setErrorMessage('');
                        setShowInstructions(false);
                    }}
                    className={''}
                />
            </div>
        );
    }

    if (createGame) {
        return (
            <div className='create-container'>
                <Header />
                <BackButton
                    label={'< back'}
                    onClick={() => {
                        setErrorMessage('');
                        setCreateGame(false)
                    }}
                    className={'back-btn'}
                />
               <form onSubmit={handleCreate} className='create-prompt'>
                    <input
                        type='text'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="enter username"
                        maxLength={20}
                        className='input-username'
                        required
                    />
                    <br />
                    <SubmitButton
                        label={'create lobby'}
                        className='button create-lobby' 
                    />
                </form> 
                {errorMessage && <p role='alert'>{errorMessage}</p>}
            </div>
        );
    }

    if (joinGame) {
        return (
            <div className=''>
               <form onSubmit={handleJoin}>
                    <input
                        type='text'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="enter username"
                        maxLength={20}
                        required
                    />
                    <input
                        type='text'
                        value={roomCode}
                        onChange={(e) => setRoomCode(e.target.value)}
                        placeholder="enter room code"
                        minLength={4} 
                        maxLength={4}
                        required
                    />
                    <SubmitButton
                        label={'Join lobby'}
                        className='' 
                    />
                    <ClickButton
                    label={'Back'}
                    type={'reset'}
                    onClick={() => {
                        setErrorMessage('');
                        setJoinGame(false)
                    }}
                    className={''}
                />
                {errorMessage && <p role='alert'>{errorMessage}</p>}
                </form> 
            </div>
        );
    }

    



    return (
        <main>
            <Header />
            {/*<div className='header-gap'></div>*/}
            <div className='home-container'>
                <ClickButton
                    label='create game'
                    type={'button'}
                    onClick={() => setCreateGame(true)}
                    className={'home-item button create'}
                />
                <ClickButton
                    label={'join game'}
                    type={'button'}
                    onClick={() => setJoinGame(true)}
                    className={'home-item button join'}
                />
                <ClickButton
                    label={'instructions'}
                    type={'button'}
                    onClick={() => setShowInstructions(true)}
                    className={'home-item button instructions'}
                />
            </div>
        </main> 
    );
}
