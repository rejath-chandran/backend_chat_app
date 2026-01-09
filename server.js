import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import ChatService from './chat.service.js';

const app = express();

const server = http.createServer(app);


app.get('/', (req, res) => {
  res.send('Hello, World!');
});



const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});
const chatService = new ChatService(io);



chatService.init();
server.listen(8000, () => {
  console.log('Server is running on http://localhost:8000');
});