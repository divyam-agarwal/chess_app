import { useEffect, useState } from "react";
import { Button } from "../components/Button";
import { ChessBoard } from "../components/ChessBoard";
import { useSocket } from "../hooks/useSocket";
import { Chess } from "chess.js";
import { MESSAGE_EVENTS } from "@chessapp/shared";


export const Game = () => {
  const socket = useSocket();
  const [chess, setChess] = useState(new Chess())
  const [currentPlayerColor, setCurrentPlayerColor] = useState<"w"|"b"|null>(null);
  //const [board, setBoard] = useState(chess.board());

  useEffect(() => {
    if(!socket) return;

    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      console.log("Message from server ", message);

      switch(message.type) {
        case MESSAGE_EVENTS.INIT_GAME:
          setChess(new Chess());
          setCurrentPlayerColor(message.payload.color === "white" ? "w" : "b");
          console.log("Game initialized");
          break;
        case MESSAGE_EVENTS.MOVE:
          console.log("chess fen position:" + chess.fen())
          try {
            chess.move(message.payload);
          } catch (error) {
            console.log("Invalid move received from server:", message.payload);
          }
          
          console.log("chess fen position:" + chess.fen())
          setChess(chess);
          console.log("Move received: ", message.payload);
          break;
        case MESSAGE_EVENTS.GAME_OVER:
          console.log("Game over: ", message.payload);
          break;
        default:
          console.warn("Unknown message type: ", message.type);
      }
    }
  })


  return (
    <div className="flex justify-center bg-[#121212] text-white font-sans">
    <div className="game-container flex justify-center gap-8 p-8 rounded-lg">

    {/* <!-- Chess Board --> */}
    <ChessBoard currentPlayerColor={currentPlayerColor} chess={chess} socket={socket}/>
    

    {/* <!-- Side Panel --> */}
    {/* <Button */}
    <div className="side-panel flex flex-col justify-between">

      <div>
        <div className="player bg-[#2e2e2e] p-4 rounded-lg mb-4">
          <h3 className="text-2xl mb-3">Black Player</h3>
          <p className="status text-1.5xl">Waiting...</p>
        </div>

        <div className="player bg-[#2e2e2e] p-4 rounded-lg mb-4">
          <h3 className="text-2xl mb-3">White Player</h3>
          <p className="status text-1.5xl">Ready</p>
        </div>
      </div>

      <div className="controls bg-[#2e2e2e] p-4 rounded-lg">
        <button onClick={() => {
          socket?.send(JSON.stringify({type: MESSAGE_EVENTS.INIT_GAME}));
        }} className="bg-[#7fa650] text-white px-4 py-2 rounded-lg hover:brightness-110">▶ Play Game</button>
      </div>

    </div>

  </div>
  </div>
  )
}