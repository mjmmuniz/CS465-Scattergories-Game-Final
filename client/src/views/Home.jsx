import { useEffect, useState } from 'react';
import ClickButton from '../components/ClickButton';
import SubmitButton from '../components/SubmitButton';
import { socket } from '../Socket';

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
        console.log('create button pressed in create');
        e.preventDefault();
        setErrorMessage('');
        socket.emit('create_room', { username });
    };

    const handleJoin=(e) => {
        console.log('join button pressed');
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
            <div>
               <form onSubmit={handleCreate}>
                    <input
                        type='text'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="enter username"
                        maxLength={20}
                        required
                    />
                    <SubmitButton
                        label={'Create lobby'}
                        type={'submit'}
                        onClick={() => console.log('clicked create game w username')}
                        
                    />
                </form> 
                <ClickButton
                    label={'Back'}
                    type={'reset'}
                    onClick={() => {
                        setErrorMessage('');
                        setCreateGame(false)
                    }}
                    className={''}
                />
                {errorMessage && <p role='alert'>{errorMessage}</p>}
            </div>
        );
    }

    if (joinGame) {
        return (
            <div>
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
                        type={'submit'}
                        onClick={() => console.log('clicked create game w username')}
                        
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
            <div>
                <br/>
                <ClickButton
                    label={'Create game'}
                    type={'button'}
                    onClick={() => setCreateGame(true)}
                    className={''}
                />
                <br/>
                <ClickButton
                    label={'Join game'}
                    type={'button'}
                    onClick={() => setJoinGame(true)}
                    className={''}
                />
                <br/>
                <ClickButton
                    label={'Instructions'}
                    type={'button'}
                    onClick={() => setShowInstructions(true)}
                    className={''}
                />
            </div>
        </main> 
    );
}
