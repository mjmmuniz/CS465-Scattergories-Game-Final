// manages rooms data structure

const MIN_CODE = 1000;
const MAX_CODE = 9999;
const ALPHABET = 'ABCDEFGHIJKLMNOPRSTVWY'.split('');

class roomManager {
    constructor() {
        this.rooms = new Map();
    }

    // generate and return the unique code for the game
    createCode() {
        let code = 0;       // code for game
        let attempts = 0;   // attempts to generate code
            
        // generate number between 1000-9999
        do {
            code = Math.floor(Math.random() * (MAX_CODE - MIN_CODE + 1)) + MIN_CODE;
            // stringify the number code
            code = String(code);
            attempts += 1;
        } while (this.rooms.has(code) && attempts < 25);
        
        return code;
    }

    getFirstLetter(usedLetters) {
        const validPool = ALPHABET.filter((char) => !usedLetters.includes(char));
        const pool = validPool.length > 0 ? validPool : ALPHABET;
        const letter = pool[Math.floor(Math.random() * pool.length)];
        const allUsedLetters = validPool.length > 0 ? [...usedLetters, letter] : [letter];
    
        return { letter, allUsedLetters };
    }
    
    // create and return room 
    createRoom(hostSocketId, username) {
        const code = this.createCode();
        const { letter, allUsedLetters } = this.getFirstLetter([]);

        const room = {
            code,
            hostId: hostSocketId,
            phase: 'lobby',
            letter,
            usedLetters: allUsedLetters,
            categories: [],
            usedCategories: [],
            players: [
                {
                    id: hostSocketId,
                    username,
                    isHost: true,
                    isReady: false,
                    score: 0,
		    answers: {},
	            hasSubmitted: false
                }
            ],
        }
        
        console.log("room created:", code);
        this.rooms.set(code, room);
        return room;
    }

    // return room if code exists, null otherwise
    joinRoom(code) {
        return (this.rooms.get(code) || null);
    }

    // add player and information to game
    addPlayer(code, socketId, username) {
        const room = this.joinRoom(code);
        // if room does not exist
        if (!room) {
            return { error: 'room not found' };
        }
        // if room already started game
        if (room.phase !== 'lobby') {
            return { error: 'game already started' };
        }

        // object for player information
        const player = {
            id: socketId,
            username: username,
            isHost: socketId === room.hostId,
            isReady: false,
            score: 0,
	    answers: {},
	    hasSubmitted: false
        };

        console.log("room joined:", code);
        room.players.push(player);
        return {room, player};
    }

    removePlayer(socketId) {
        const entry = Array.from(this.rooms.entries()). find(([, room]) =>
            room.players.some((player) => player.id === socketId)
        );

        if (!entry) {
            return null;
        }

        const [code, room] = entry;
        const playerIndex = room.players.findIndex((player) => player.id === socketId);

        if (playerIndex === -1) {
            return null;
        }

        const [removedPlayer] = room.players.splice(playerIndex, 1);

        if (room.players.length === 0) {
            this.rooms.delete(code);
            return { code, room: null, removedPlayer, roomDeleted: true };
        }

        if (room.hostId === socketId) {
            room.hostId = room.players[0].id;
            room.players[0].isHost = true;
            room.players[0].isReady = false;
        }

        return { code, room, removedPlayer, roomDeleted: false };
    }

    getLetter(code, socketId) {
        const room = this.rooms.get(code);
        
        if (!room) {
            return { error : 'room not found' };
        }

        if (room.hostId !== socketId) {
            return { error : 'only host can re-roll' };
        }

        if (room.phase !== 'lobby') {
            return { error : 're-roll can only occur in lobby' };
        }

        const { letter, allUsedLetters } = this.getFirstLetter(room.usedLetters);
        room.letter = letter;
        room.usedLetters = allUsedLetters;

        return { room };
    }
    
    // ready up to start game
    readyUp(code, socketId) {
        const room = this.joinRoom(code);
        //if room does not exist
        if (!room) {
            return { error : 'room not found' };
        }
        if (room.phase !== 'lobby') {
            return { error : 'no longer in lobby'};
        }
        const player = room.players.find((p) => p.id === socketId);
        if (!player) {
            return { error: 'player not in room' };
        }
        if (player.isReady)
        {
            return {room, player};
        }

        player.isReady = true;
        return {room, player};
    }

    startGame(code, socketId) {
        const room = this.joinRoom(code);
        if (!room) {
            return { error : 'room not found' };
        }
	if (room.phase !== 'lobby') {
	    return { error: 'game already started' };
	}
        if (room.hostId !== socketId) {
            return { error : 'only host can start game' };
        }
        if (room.players.length < 2) {
            return { error : 'not enough players to start game'};
        }
        
        const otherPlayers = room.players.filter((player) => player.id !== socketId);
        const othersReady = otherPlayers.every((player) => Boolean(player.isReady));
        if (!othersReady) {
            return { error : 'all players need to be ready to start game'};
        }

        const host = room.players.find((player) => player.id === socketId);
        if (host) {
            host.isReady = true;
        }

        room.phase = 'gameplay';
        console.log('entering gameplay');
        return { room };
    }

    // makes sure the answers are saved for review
    submitAnswers(code, socketId, answers) {
        const room = this.joinRoom(code);
        if (!room) {
            return { error : 'room not found' };
        }
	if (room.phase !== 'gameplay') {
	    return { error: 'game is not in the gameplay view' };
	}
	
	const player = room.players.find((p) => p.id === socketId);
	if (!player) {
		return { error: 'player is not in the room' };
	}

	player.answers = answers;
	player.hasSubmitted = true;

	const everyoneSubmitted = room.players.every((p) => p.hasSubmitted);
	if (everyoneSubmitted) {
		room.phase = 'voting';
	}
	return { room };
    }
	
}

module.exports = new roomManager();
