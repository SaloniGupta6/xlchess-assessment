import { useEffect, useState } from "react";
import ChessSquare from "./ChessSquare";

const initialBoard = [
  ["br", "bn", "bb", "bq", "bk", "bb", "bn", "br"],
  ["bp", "bp", "bp", "bp", "bp", "bp", "bp", "bp"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["wp", "wp", "wp", "wp", "wp", "wp", "wp", "wp"],
  ["wr", "wn", "wb", "wq", "wk", "wb", "wn", "wr"],
];

const moves = [
  {
    from: [6, 4],
    to: [4, 4],
  },

  {
    from: [1, 4],
    to: [3, 4],
  },

  {
    from: [7, 6],
    to: [5, 5],
  },

  {
    from: [0, 1],
    to: [2, 2],
  },

  {
    from: [7, 5],
    to: [3, 1],
  },

  {
    from: [1, 0],
    to: [2, 0],
  },

  {
    from: [3, 1],
    to: [4, 2],
  },

  {
    from: [0, 6],
    to: [2, 5],
  },
];

export default function AnimatedHeroBoard() {
  const [board, setBoard] = useState(initialBoard);

  const [moveIndex, setMoveIndex] = useState(0);

  const [highlight, setHighlight] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setBoard((previous) => {
        const next = previous.map((r) => [...r]);

        const move = moves[moveIndex];

        const piece = next[move.from[0]][move.from[1]];

        next[move.from[0]][move.from[1]] = "";

        next[move.to[0]][move.to[1]] = piece;

        setHighlight([move.from, move.to]);

        return next;
      });

      setMoveIndex((prev) => {
        if (prev === moves.length - 1) {
          setTimeout(() => {
            setBoard(initialBoard);
          }, 1000);

          return 0;
        }

        return prev + 1;
      });
    }, 1300);

    return () => clearInterval(timer);
  }, [moveIndex]);

  return (
    <div
      className="
        w-[520px]
        h-[520px]
        max-w-[90vw]
        max-h-[90vw]
        grid
        grid-cols-8
        grid-rows-8
        rounded-2xl
        overflow-hidden
        shadow-[0_0_50px_rgba(120,80,255,.4)]
      "
    >
      {board.map((row, r) =>
        row.map((piece, c) => (
          <ChessSquare
            key={`${r}-${c}`}
            piece={piece}
            dark={(r + c) % 2 === 1}
            highlight={highlight.some(
              ([hr, hc]) => hr === r && hc === c
            )}
          />
        ))
      )}
    </div>
  );
}