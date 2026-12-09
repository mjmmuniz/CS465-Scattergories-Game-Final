// socket.io coordinator

const roomManager = require('../state/roomManager');
const lobbyManager = require('./lobbyManager');

module.exports = function useSocketHandlers(io) {
    // client connects
    io.on('connection', (socket) => {
        console.log('client connected: ', socket.id);
        lobbyManager(io, socket);
        
        // client disconnects
        socket.on('disconnect', () => {
            console.log('client disconnected: ', socket.id);
            // remove player from room
            const cleanUp = roomManager.removePlayer(socket.id);
            if (cleanUp && !cleanUp.roomDeleted && cleanUp.room) {
                io.to(cleanUp.code).emit('room_updated', cleanUp.room);
            }
        });

        // error connecting
        socket.on('connect_error', (err) => {
            console.error('socket connect_error:', err.message);
        })
    });
};
