// listens for network triggers from clients
// calls roomManager.js methods to update the state
// sends responses back over the network

const roomManager = require('../state/roomManager');

module.exports = function manageLobby(io, socket) {
    socket.on('create_room', ({ username } = {}) => {
        console.log('create_room received from:', username);
        const room = roomManager.createRoom(socket.id, username);
        socket.join(room.code);

        socket.emit('room_joined', {
            roomCode: room.code,
            room
        });

        io.to(room.code).emit('room_updated', room);
    });

    socket.on('join_room', ({ roomCode, username } = {}) => {
        const result = roomManager.addPlayer(roomCode, socket.id, username);

        if (result.error) {
            socket.emit('room_error', { message: result.error });
            return;
        }

        console.log('join_room received from:', username);
        socket.join(result.room.code);
        socket.emit('room_joined', {
            roomCode: result.room.code,
            room: result.room
        });
        io.to(result.room.code).emit('room_updated', result.room);
    });

    socket.on('get_letter', ({ roomCode } = {}) => {
        const result = roomManager.getLetter(roomCode, socket.id);

        if (result.error) {
            socket.emit('room_error', { message: result.error });
            return;
        }
    
        io.to(roomCode).emit('room_updated', result.room);
    });

    socket.on('ready_game', ({ roomCode } = {}) => {
        const result = roomManager.readyUp(roomCode, socket.id);

        if (result.error) {
            socket.emit('room_error', { message: result.error });
            return;
        }

        io.to(result.room.code).emit('room_updated', result.room);
    });

    socket.on('start_game', ({ roomCode } = {}) => {
        console.log('reaching start_game in lobbyManager.js');
        const result = roomManager.startGame(roomCode, socket.id);

        if (result.error) {
            socket.emit('room_error', { message: result.error });
            return;
        }

        io.to(result.room.code).emit('room_updated', result.room);
    });

    
};