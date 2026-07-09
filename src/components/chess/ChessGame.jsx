import { useEffect, useState } from "react";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";
import { motion } from "framer-motion";

const opening = [
  "e4",
  "e5",
  "Nf3",
  "Nc6",
  "Bb5",
  "a6",
  "Ba4",
  "Nf6",
  "O-O",
  "Be7",
  "Re1",
  "b5",
  "Bb3",
  "d6",
  "c3",
  "O-O",
  "h3",
  "Nb8",
];

export default function ChessGame() {
  const [game, setGame] = useState(new Chess());
  const [lastMove, setLastMove] = useState({});
  const [moveIndex, setMoveIndex] = useState(0);

  useEffect(() => {
    let chess = new Chess();
    let current = 0;

    const interval = setInterval(() => {
      if (current >= opening.length) {
        chess = new Chess();
        current = 0;

        setGame(new Chess());
        setLastMove({});
        setMoveIndex(0);

        return;
      }

      const move = chess.move(opening[current]);

      if (move) {
        setGame(new Chess(chess.fen()));

        setLastMove({
          from: move.from,
          to: move.to,
        });

        setMoveIndex(current + 1);
      }

      current++;
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="relative"
      animate={{
        boxShadow: [
          "0 0 30px rgba(99,102,241,.25)",
          "0 0 70px rgba(139,92,246,.45)",
          "0 0 30px rgba(99,102,241,.25)",
        ],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
      }}
    >
      {/* Live Badge */}

      <motion.div
        animate={{
          opacity: [1, 0.4, 1],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
        }}
        className="absolute -top-14 left-0 flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/15 border border-red-500/30 text-red-300 text-sm font-semibold z-20"
      >
        <div className="w-2 h-2 rounded-full bg-red-500"></div>
        LIVE
      </motion.div>

      {/* Move Counter */}

      <div className="absolute -top-14 right-0 px-4 py-2 rounded-full bg-indigo-500/20 border border-indigo-400/20 text-indigo-200 text-sm font-medium z-20">
        Move {moveIndex} / {opening.length}
      </div>

      <Chessboard
        id="hero-board"
        position={game.fen()}
        boardWidth={500}
        arePiecesDraggable={false}
        animationDuration={900}
        customBoardStyle={{
          borderRadius: "22px",
          overflow: "hidden",
          boxShadow: "0 0 60px rgba(99,102,241,.35)",
        }}
        customDarkSquareStyle={{
          backgroundColor: "#2B3558",
        }}
        customLightSquareStyle={{
          backgroundColor: "#DEE6F2",
        }}
        customSquareStyles={{
          ...(lastMove.from && {
            [lastMove.from]: {
              backgroundColor: "rgba(99,102,241,.45)",
            },
          }),
          ...(lastMove.to && {
            [lastMove.to]: {
              backgroundColor: "rgba(139,92,246,.45)",
            },
          }),
        }}
      />

      {/* Current Opening */}

      <div className="mt-5 flex justify-between text-sm text-gray-300">
        <span>Opening</span>

        <span className="font-semibold text-indigo-300">
          Ruy Lopez
        </span>
      </div>

      {/* Progress */}

      <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-indigo-500 to-violet-500"
          animate={{
            width: `${(moveIndex / opening.length) * 100}%`,
          }}
          transition={{
            duration: 0.8,
          }}
        />
      </div>

      {/* Current Move */}

      <div className="mt-4 text-center text-gray-300">
        Auto-playing Grandmaster Opening...
      </div>
    </motion.div>
  );
}