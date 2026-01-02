import { WebSocket } from "ws";
import { Chess } from "chess.js";
import { MESSAGE_EVENTS } from "@chessapp/shared";

export class Game {
    // Game logic goes here
    public player1: WebSocket;
    public player2: WebSocket;
    private board: Chess;
    private startTime: Date;

    constructor(player1: WebSocket, player2: WebSocket) {
        this.player1 = player1;
        this.player2 = player2;
        this.board = new Chess();
        this.startTime = new Date();
        this.player1.send(JSON.stringify({type: MESSAGE_EVENTS.INIT_GAME, payload: {color: "white"}}));
        this.player2.send(JSON.stringify({type: MESSAGE_EVENTS.INIT_GAME, payload: {color: "black"}}));
    }
    
    makeMove(player: WebSocket, move: {
        from: string;
        to: string;
    }) {
        //validate and make the move
        // is this user's turn?
        //is the move valid?
        try {
            this.board.move(move);
            console.log("Move made: ", move);
        } catch (error) {
            console.log("Invalid move");
            return;
        }

        if(this.board.isGameOver()){
            //send game over message
            this.player1.send(JSON.stringify({type: MESSAGE_EVENTS.GAME_OVER, payload: {
                winner: this.board.turn() === 'w' ? 'black' : 'white'
            }}));
            this.player2.send(JSON.stringify({type: MESSAGE_EVENTS.GAME_OVER, payload: {
                winner: this.board.turn() === 'w' ? 'black' : 'white'
            }}));
            return;
        }

        //notify the player which has the next move about the move
        if(this.board.turn() === 'w'){
            this.player1.send(JSON.stringify({type: MESSAGE_EVENTS.MOVE, payload: move}));
        }
        else{
            this.player2.send(JSON.stringify({type: MESSAGE_EVENTS.MOVE, payload: move}));
        }
    }
}