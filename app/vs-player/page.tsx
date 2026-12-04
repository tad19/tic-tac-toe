'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function VsPlayer() {
    const[board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
    const [isXNext, setIsXNext] = useState(true);

    const winner = calculateWinner(board);
    const isDraw = !winner && board.every((square) => square !== null);

    function handleSquareClick(index: number) {
        if(board[index] !== null || winner) return;
        
        const updatedBoard = [...board];
        updatedBoard[index] = isXNext ? "X" : "O";
        setBoard(updatedBoard);
        setIsXNext(!isXNext);
    }

    function handleReset() {
        setBoard(Array(9).fill(null));
        setIsXNext(true);
    }

    let statusMessage = `Turn: Player ${isXNext ? "X" : "O"}`;
        if(winner) {
            statusMessage = `Player ${winner} Wins!`;
        } else if(isDraw) {
            statusMessage = `It's a Draw!`;
        }
    return(
        <main className="min-h-screen w-full bg-[url('/images/background.svg')] bg-cover bg-center bg-no-repeat">
            <div className="flex flex-col items-center gap-4 mt-3">
                <h1 className="w-52 text-4xl border-4 border-black text-black text-center py-2">
                    VS Player
                </h1>
                <div className="flex justify-end pr-6 mt-4">
                    <Link href="/" className="ml-270 px-6 py-3 text-red-600 border-2 border-black">
                        Return Home
                    </Link>
                 </div>
                 <p className="mt-4 mb-4 text-3xl font-bold text-black">
                {statusMessage}
            </p>
            </div>

            <div className="grid grid-cols-3 w-fit mx-auto border-2 border-black">
                    {board.map((square, index) => (
                        <button 
                            key={index}
                            onClick={() => handleSquareClick(index)}
                            className="size-24 border-2 border-black bg-white/80 hover:bg-white text-5xl font-bold text-black flex items-center justify-center">
                            {square}
                        </button>
                    ))}
            </div>

            <button
                onClick={handleReset}
                className="mt-6 px-6 py-2 bg-black text-white font-semibold rounded-lg hover:bg-gray-800">
                    Reset Game
            </button>   
        </main>
    );
}

function calculateWinner(squares: (string | null)[]) {
  const winningLines = [
    Array.of(0, 1, 2),
    Array.of(0, 4, 8),
    Array.of(0, 3, 6),
    Array.of(1, 4, 7),
    Array.of(2, 4, 6),
    Array.of(2, 5, 8),
    Array.of(3, 4, 5),
    Array.of(6, 7, 8),
  ];

  for (const [a, b, c] of winningLines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  return null;
}
