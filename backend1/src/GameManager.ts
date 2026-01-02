import {WebSocket} from "ws";
import { Game } from "./Game.js";
import { MESSAGE_EVENTS } from "@chessapp/shared";

export class GameManager {
  // Game management logic goes here
    private games:Game[];
    private pendingUser:WebSocket|null;
    private users:WebSocket[];
        constructor() {
            this.games = [];
            this.pendingUser = null;
            this.users = [];
        }
    
    addUser(socket: WebSocket){
        console.log("Adding user " + socket.url);
        this.users.push(socket);
        this.addHandler(socket);
    }

    removeUser(socket: WebSocket){
        this.users = this.users.filter((user) => user !== socket);
    }

    private addHandler(socket: WebSocket){
        socket.on('message', (data) => {
            const message = JSON.parse(data.toString());
            // Handle different message types here
            if(message.type === MESSAGE_EVENTS.INIT_GAME){
                console.log("INIT_GAME received " + socket.url);
                if(this.pendingUser){
                    //start a game
                    const game = new Game(this.pendingUser, socket);
                    this.games.push(game);
                    this.pendingUser = null;
                }
                else{
                    this.pendingUser = socket;
                }
            }
            if(message.type === MESSAGE_EVENTS.MOVE){
                console.log("MOVE received " + message.move);
                const game = this.games.find((g) => g.player1 === socket || g.player2 === socket);
                if(game){
                    game.makeMove(socket, message.move);
                }
            }
        });


    }
}