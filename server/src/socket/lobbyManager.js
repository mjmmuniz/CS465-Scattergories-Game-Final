// listens for network triggers from clients
// sends responses back over the network

// calls roomManager.js methods to update the state
const roomManager = require('../state/roomManager');

module.exports = function manageLobby(io, socket) {
    // listens for create_room event from Home.jsx
    socket.on('create_room', ({ username } = {}) => {
        const room = roomManager.createRoom(socket.id, username);
        // subscribes to specific room
        socket.join(room.code);
        // sends room_joined event back to Home.jsx
        socket.emit('room_joined', {
            roomCode: room.code,
            room
        });
        // sends room_updated event to all connected clients
        io.to(room.code).emit('room_updated', room);
    });

    // listens for join_room event from Home.jsx
    socket.on('join_room', ({ roomCode, username } = {}) => {
        const result = roomManager.addPlayer(roomCode, socket.id, username);
        // sends room_error event back to Home.jsx if error with joining room
        if (result.error) {
            socket.emit('room_error', { message: result.error });
            return;
        }
        // subscribes to specific room
        socket.join(result.room.code);
        // sends room_joined event back to Home.jsx if successful
        socket.emit('room_joined', {
            roomCode: result.room.code,
            room: result.room
        });
        // sends room_updated event to all connected clients
        io.to(result.room.code).emit('room_updated', result.room);
    });

    // listens for get_letter event from Lobby.jsx
    socket.on('get_letter', ({ roomCode } = {}) => {
        const result = roomManager.getLetter(roomCode, socket.id);
        // sends lobby_error event back to Lobby.jsx if error with getting letter
        if (result.error) {
            socket.emit('lobby_error', { message: result.error });
            return;
        }
        // sends room_updated event to all connected clients
        io.to(roomCode).emit('room_updated', result.room);
    });

    // listens for ready_game event from Lobby.jsx
    socket.on('ready_game', ({ roomCode } = {}) => {
        const result = roomManager.readyUp(roomCode, socket.id);
        // sends lobby_error event back to Lobby.jsx if error with getting ready
        if (result.error) {
            socket.emit('lobby_error', { message: result.error });
            return;
        }
        // sends room_updated event to all connected clients
        io.to(result.room.code).emit('room_updated', result.room);
    });

    // listens for start_game event from Lobby.jsx
    socket.on('start_game', ({ roomCode } = {}) => {
        const result = roomManager.startGame(roomCode, socket.id);
        // sends lobby_error event back to Lobby.jsx if error with starting game
        if (result.error) {
            socket.emit('lobby_error', { message: result.error });
            return;
        }
        // sends room_updated event to all connected clients
        io.to(result.room.code).emit('room_updated', result.room);
    });
};
