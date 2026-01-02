import type { Chess, Color, PieceSymbol, Square } from "chess.js";
import { useState } from "react";
import { MESSAGE_EVENTS } from "@chessapp/shared";


export const ChessBoard = ({currentPlayerColor, chess, socket}:{currentPlayerColor: "w"|"b"|null, chess: Chess, socket:WebSocket|null}) => {
        const [from, setFrom] = useState<Square|null>(null);
        const [to, setTo] = useState<Square|null>(null);
        const board = chess.board();

  return (
    <div className="board grid grid-cols-8 grid-rows-8 border-4 w-[clamp(320px,80vw,600px)]
            aspect-square border-gray-900">
    {board.map((row, rowIndex) =>
      row.map((piece, colIndex) => {
        const isDark = (rowIndex + colIndex) % 2 === 1;
        const squareColor = isDark ? 'bg-[#769656]' : 'bg-[#eeeed2]';
        const squareCalculated:Square = String.fromCharCode('a'.charCodeAt(0) + colIndex) + (8 - rowIndex) as Square;
      
        return (
          <div key={`${squareCalculated}`} onClick={()=>{
            //highlight all possible attack squares
            if(!from && !piece) return;
            if(!from){
                const turn:Color = chess.turn();
                if(piece && piece.color === turn && (currentPlayerColor === null || piece.color === currentPlayerColor)){
                    setFrom(squareCalculated);
                    //highlight possible moves
                    const moves = chess.moves({square: squareCalculated, verbose: true});
                    console.log("Possible moves: ", moves.map(m => m.to));
                }
            }
            else{
                    const moves = chess.moves({square: from, verbose: true});
                    const isValidMove = moves.find(m => m.to === squareCalculated);
                    if(isValidMove && socket && currentPlayerColor === chess.turn()){
                        //make the move
                        chess.move({from: from, to: squareCalculated});
                        socket.send(JSON.stringify({
                            type: MESSAGE_EVENTS.MOVE,
                            move : {
                                from: from,
                                to: squareCalculated
                            }
                        }))
                        console.log("Move sent: ", {from: from, to: squareCalculated});
                    }
                    else{
                      if(!isValidMove){
                        console.log("Invalid move attempted from ", from, " to ", squareCalculated);
                      }
                      if(!socket){
                        console.log("No socket connection!!");
                      }
                    }
                    setFrom(null);
            }

  
          }} 
          className={`square flex justify-center items-center cursor-pointer text-5xl ${squareColor} hover:brightness-110`}>
            {piece ? <img src={`../images/${piece.color+piece.type.toLowerCase()}.png`} alt={piece.type} /> : ''}
          </div>
    );
      })
    )}
  </div>
)}