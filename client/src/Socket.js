// creates and exports socket connection

import { io } from 'socket.io-client';

// before frontend deployment
// const URL = process.env.NODE_ENV === 'production' ? undefined : 'http://localhost:3001';

// for frontend deployment
const rawUrl = import.meta.env.VITE_SERVER_URL || 'http://localhost:3001';
const URL = rawUrl.replace(/\/+$/, '');
export const socket = io(URL);
window.socket = socket;