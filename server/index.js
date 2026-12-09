// server and socket setup

const express = require('express');
const http = require('http');
const cors = require('cors');

const allowedOrigins = [
    'http://127.0.0.1:5173',
    'http://localhost:5173',
    process.env.CLIENT_ORIGIN
].filter(Boolean);

const app = express();
// app.use(cors());
app.use(cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST']
}));

const useSocketHandlers = require('./src/socket');
const { Server } = require('socket.io');
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        //origin: ['http://127.0.0.1:5173', 'http://localhost:5173'],
        origin: allowedOrigins,
        methods: ['GET', 'POST']
    }
});

app.get('/', (req, res) => {
    res.send('running');
});

useSocketHandlers(io);

const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || '0.0.0.0';
server.listen(PORT, HOST, () => {
    console.log(`server running on http://${HOST}:${PORT}`);
});
