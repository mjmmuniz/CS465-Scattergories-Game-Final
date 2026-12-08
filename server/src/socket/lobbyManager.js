// listens for network triggers from clients
// calls roomManager.js methods to update the state
// sends responses back over the network

const roomManager = require('../state/roomManager');

async function getRoomRandomCategories() {
	const response = await fetch('http://localhost:3000/categories');

	if (!response.ok) {
		throw new Error('Could not fetch categories.');
	}

	const documents = await response.json();
	const themes = documents[0];

	if (!themes || typeof themes !== 'object') {
		throw new Error('The category data could not be found.');
	}

	const randomCategories = [];
	
	for (const theme in themes) {
		if (theme === '_id')
			continue;
		
		const items = themes[theme];

		if (Array.isArray(items) && items.length > 0) {
			const randomItem = items[Math.floor(Math.random() * items.length)];

			randomCategories.push({theme, item: randomItem});
		}
	}

	if (randomCategories.length === 0) {
		throw new Error('There were no usable categories found. :(');
	}

	return randomCategories;
}

module.exports = function manageLobby(io, socket) {
    socket.on('create_room', ({ username } = {}) => {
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
            socket.emit('lobby_error', { message: result.error });
            return;
        }
    
        io.to(roomCode).emit('room_updated', result.room);
    });

    socket.on('ready_game', ({ roomCode } = {}) => {
        const result = roomManager.readyUp(roomCode, socket.id);

        if (result.error) {
            socket.emit('lobby_error', { message: result.error });
            return;
        }

        io.to(result.room.code).emit('room_updated', result.room);
    });

    socket.on('start_game', async ({ roomCode } = {}) => {
	try {
		const randomCategories = await getRoomRandomCategories();
		const result = roomManager.startGame(roomCode, socket.id);

		if (result.error) {
		    socket.emit('room_error', { message: result.error });
		    return;
		}
		result.room.categories = randomCategories;

		io.to(result.room.code).emit('room_updated', result.room);
	} catch (error) {
		console.error('The game could not be started, sorry! ERROR: ', error);

		socket.emit('room_error', { message: 'An error has occured :(' });
	}
    }); 

    socket.on('submit_answers', ({ roomCode, answers } = {}) => {
	const result = roomManager.submitAnswers(
		roomCode,
		socket.id,
		answers
	);
	
	if (result.error) {
		socket.emit('room_error', { message: result.error });
		return;
	}
	
	io.to(result.room.code).emit('room_updated', result.room);
    });
};
