import { WebSocketServer } from 'ws';
import {WebSocket as WS} from 'ws';
import { GameManager } from './GameManager.js';
import { App } from './middleware/app.js';
import jwt from 'jsonwebtoken';
import dotenv from "dotenv";
dotenv.config();

const wss = new WebSocketServer({ port: process.env.WSSPORT ? parseInt(process.env.WSSPORT) : 8080 });
const gameManager = new GameManager();

const app = new App();
app.getServer

wss.on('connection', function connection(ws:WS, req) {
  
  console.log('New client connected ' + ws.url);
  gameManager.addUser(ws);

  ws.on('disconnect', function close() {
    console.log('client disconnected ' + ws.url);
    gameManager.removeUser(ws);
  });
});