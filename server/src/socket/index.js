const lobbyManager = require('./lobbyManager');

module.exports = function useSocketHandlers(io) {
    io.on('connection', (socket) => {
        console.log('client connected: ', socket.id);
        
        lobbyManager(io, socket);

        socket.on('disconnect', () => {
            console.log('client disconnected: ', socket.id);
        });
    });
};
