// manages rooms data structure

const MIN_CODE = 1000;                                  // min room code
const MAX_CODE = 9999;                                  // max room code
const ALPHABET = 'ABCDEFGHIJKLMNOPRSTVWY'.split('');    // game letter options

// room manager class
class roomManager {
    // initialize new room
    constructor() {
        this.rooms = new Map();     // key is room code, value is room object
    }

    // generate and return the unique code for the room
    createCode() {
        let code = 0;       // code for room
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

    // get unused letter
    // return object including letter and used letters
    getFirstLetter(usedLetters) {
        const validPool = ALPHABET.filter((char) => !usedLetters.includes(char));
        const pool = validPool.length > 0 ? validPool : ALPHABET;
        const letter = pool[Math.floor(Math.random() * pool.length)];
        const allUsedLetters = validPool.length > 0 ? [...usedLetters, letter] : [letter];
    
        return { letter, allUsedLetters };
    }
    
    // create and return room 
    createRoom(hostSocketId, username) {
        // create room code
        const code = this.createCode();
        // get game letter
        const { letter, allUsedLetters } = this.getFirstLetter([]);
        // initialize room object
        const room = {                  
            code,                           // room code
            hostId: hostSocketId,           // host id
            phase: 'lobby',                 // current phase of room
            letter,                         // current game letter
            usedLetters: allUsedLetters,    // previous game letters
            categories: [],                 // current categories array
            usedCategories: [],             // used categories array
            players: [                      // players array
                // players object 
                {                           
                    id: hostSocketId,       
                    username,               
                    isHost: true,           
                    isReady: false,
                    score: 0
                }
            ],
        }
        
        console.log("room created:", code);
        // add key value pair to entries
        this.rooms.set(code, room);         
        return room;
    }

    // return room object if room code exists, null otherwise
    joinRoom(code) {
        return (this.rooms.get(code) || null);
    }

    // add player and information to room
    // return room and player objects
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
            id: socketId,                       // socket id
            username: username,                 // username
            isHost: socketId === room.hostId,   // bool if player is host
            isReady: false,                     // bool if player is ready
            score: 0                            // total score
        };

        console.log("room joined:", code);
        // add player to players array
        room.players.push(player);
        return {room, player};
    }

    // remove player from room
    // return object including room code, room, removed player, and if the room has been deleted or not
    removePlayer(socketId) {
        // determine if player to remove exists
        const entry = Array.from(this.rooms.entries()). find(([, room]) =>
            room.players.some((player) => player.id === socketId)
        );
        // return null if player does not exist
        if (!entry) {
            return null;
        }

        // determine player index in player array
        const [code, room] = entry;
        const playerIndex = room.players.findIndex((player) => player.id === socketId);
        // return null if player does not exist
        if (playerIndex === -1) {
            return null;
        }

        // remove player from players array
        const [removedPlayer] = room.players.splice(playerIndex, 1);
        // delete room if now empty and return object
        if (room.players.length === 0) {
            this.rooms.delete(code);
            return { code, room: null, removedPlayer, roomDeleted: true };
        }
        // update host if host was removed
        if (room.hostId === socketId) {
            room.hostId = room.players[0].id;
            room.players[0].isHost = true;
            room.players[0].isReady = false;
        }
        return { code, room, removedPlayer, roomDeleted: false };
    }

    // get letter wrapper
    // return room object
    getLetter(code, socketId) {
        const room = this.rooms.get(code);
        // if room does not exist return error 
        if (!room) {
            return { error : 'room not found' };
        }
        // if player is not host return error
        if (room.hostId !== socketId) {
            return { error : 'only host can re-roll' };
        }
        // if room is not in lobby return error
        if (room.phase !== 'lobby') {
            return { error : 're-roll can only occur in lobby' };
        }

        // get unused letter and update used letters
        const { letter, allUsedLetters } = this.getFirstLetter(room.usedLetters);
        room.letter = letter;
        room.usedLetters = allUsedLetters;
        return { room };
    }
    
    // ready up to start game
    // return object with room and player
    readyUp(code, socketId) {
        const room = this.joinRoom(code);
        // if room does not exist return error
        if (!room) {
            return { error : 'room not found' };
        }
        // if room started playing return error
        if (room.phase !== 'lobby') {
            return { error : 'no longer in lobby'};
        }

        const player = room.players.find((p) => p.id === socketId);
        // if player is not in player array return error
        if (!player) {
            return { error: 'player not in room' };
        }
        // if player is ready return
        if (player.isReady)
        {
            return {room, player};
        }

        // set player to ready and return
        player.isReady = true;
        return {room, player};
    }

    // start game and update phase
    // return room object
    startGame(code, socketId) {
        const room = this.joinRoom(code);
        // if room does not exist return error
        if (!room) {
            return { error : 'room not found' };
        }
	      if (room.phase !== 'lobby') {
	          return { error: 'game already started' };
	      }
        // if non-host player is attempting to start game return error
        if (room.hostId !== socketId) {
            return { error : 'only host can start game' };
        }
        // if game has less than 2 players return error
        if (room.players.length < 2) {
            return { error : 'not enough players to start game'};
        }
        
        // check if all players are ready
        const otherPlayers = room.players.filter((player) => player.id !== socketId);
        const othersReady = otherPlayers.every((player) => Boolean(player.isReady));
        // if not all players are ready return error
        if (!othersReady) {
            return { error : 'all players need to be ready to start game'};
        }

        // set host to ready
        const host = room.players.find((player) => player.id === socketId);
        if (host) {
            host.isReady = true;
        }
        // set phase to gameplay
        room.phase = 'gameplay';

        console.log('entering gameplay');
        return { room };
    }
}

module.exports = new roomManager();
