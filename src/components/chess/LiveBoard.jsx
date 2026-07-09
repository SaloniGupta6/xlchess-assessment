import { useState, useEffect, useRef } from "react";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";
import { motion } from "framer-motion";

import GameControls from "./GameControls";
import MoveHistory from "./MoveHistory";
import CapturedPieces from "./CapturedPieces";
import PlayerClock from "./PlayerClock";
import { getComputerMove } from "./chessAI";
import { playSound } from "./soundManager";
import GameOverModal from "./GameOverModal";
export default function LiveBoard() {
  const gameRef = useRef(new Chess());
  
  

  const [fen, setFen] = useState(gameRef.current.fen());
  const [history, setHistory] = useState([]);
  const [thinking, setThinking] = useState(false);
  const [boardOrientation, setBoardOrientation] = useState("white");
  const [lastMove, setLastMove] = useState({});
  const [showGameOver, setShowGameOver] = useState(false);

const [winner, setWinner] = useState("");

const [gameResult, setGameResult] = useState("");
  const [moveSquares, setMoveSquares] = useState({});
  const [checkSquare, setCheckSquare] = useState(null);

  const [whiteTime, setWhiteTime] = useState(600);
  const [blackTime, setBlackTime] = useState(600);

  const game = gameRef.current;

  useEffect(() => {

    const interval = setInterval(() => {
  
      console.log(
        "thinking:",
        thinking,
        "turn:",
        gameRef.current.turn()
      );
  
      if (thinking) {
        console.log("AI clock");
        setBlackTime((t) => Math.max(t - 1, 0));
      }
  
      else if (gameRef.current.turn() === "w") {
        console.log("Player clock");
        setWhiteTime((t) => Math.max(t - 1, 0));
      }
  
    },1000);
  
    return () => clearInterval(interval);
  
  },[thinking]);

  function refreshBoard() {
    setFen(gameRef.current.fen());
  
    setHistory(
      gameRef.current.history({
        verbose: true,
      })
    );
  
    if (gameRef.current.inCheck()) {
      let kingSquare = null;
  
      gameRef.current.board().forEach((row) => {
        row.forEach((piece) => {
          if (
            piece &&
            piece.type === "k" &&
            piece.color === gameRef.current.turn()
          ) {
            kingSquare = piece.square;
          }
        });
      });
  
      setCheckSquare(kingSquare);
    } else {
      setCheckSquare(null);
    }
  }
if (gameRef.current.isDraw()) {
    playSound("draw");
}
function onSquareClick(square) {
    // Only allow selecting your own pieces
    if (gameRef.current.turn() !== "w") {
      return;
    }
  
    const moves = gameRef.current.moves({
      square,
      verbose: true,
    });
  
    if (moves.length === 0) {
      setMoveSquares({});
      return;
    }
  
    const squares = {};
  
    // Highlight selected square
    squares[square] = {
      backgroundColor: "rgba(99,102,241,.35)",
    };
  
    // Show legal moves
    moves.forEach((move) => {
      squares[move.to] = {
        background:
          "radial-gradient(circle, rgba(34,197,94,0.65) 22%, transparent 24%)",
        borderRadius: "50%",
      };
    });
  
    setMoveSquares(squares);
  }

  function checkGameOver() {
    if (!gameRef.current.isGameOver()) return;
  
    if (gameRef.current.isCheckmate()) {
  
      if (gameRef.current.turn() === "w") {
        setWinner("🤖 AI Wins");
        playSound("lose");
      } else {
        setWinner("🏆 You Win!");
        playSound("win");
      }
  
      setGameResult("Checkmate");
  
    }
  
    else if (gameRef.current.isStalemate()) {
  
      setWinner("🤝 Draw");
      setGameResult("Stalemate");
  
      playSound("draw");
  
    }
  
    else {
  
      setWinner("🤝 Draw");
      setGameResult("Draw");
  
      playSound("draw");
  
    }
  
    setShowGameOver(true);
  }
  function makeComputerMove() {
    if (gameRef.current.isGameOver()) return;

    setThinking(true);

    setTimeout(() => {
      const bestMove = getComputerMove(gameRef.current);

      if (!bestMove) {
        setThinking(false);
        return;
      }

      const move = gameRef.current.move({
        from: bestMove.from,
        to: bestMove.to,
        promotion: bestMove.promotion || "q",
      });
      if (move.captured) {
        playSound("capture");
      } else {
        playSound("move");
      }

      if (!move) {
        setThinking(false);
        return;
      }

      setLastMove({
        from: move.from,
        to: move.to,
      });

      refreshBoard();
      checkGameOver();
      if (gameRef.current.inCheck()) {
        playSound("check");
      }
      if (gameRef.current.isCheckmate()) {

        playSound("checkmate");
    
        if (gameRef.current.turn() === "b") {
            playSound("win");
        } else {
            playSound("lose");
        }
    
    }
    
    if (gameRef.current.isDraw()) {
        playSound("draw");
    }

      setThinking(false);
    }, 1500);
  }

  function onDrop(sourceSquare, targetSquare) {
    if (thinking) return false;

    if (gameRef.current.turn() !== "w") return false;

    const move = gameRef.current.move({
        
      from: sourceSquare,
      to: targetSquare,
      promotion: "q",
    });
    if (move.captured) {
        playSound("capture");
      } else {
        playSound("move");
      }

    if (!move) return false;

    setLastMove({
      from: move.from,
      to: move.to,
    });

    refreshBoard();

setMoveSquares({});

checkGameOver();

if (!gameRef.current.isGameOver()) {
  makeComputerMove();
}
    return true;
  }

  function resetGame() {
    gameRef.current = new Chess();

    setFen(gameRef.current.fen());

    setHistory([]);

    setThinking(false);

    setLastMove({});
    setCheckSquare(null);

    setWhiteTime(600);

    setBlackTime(600);
    setShowGameOver(false);

setWinner("");

setGameResult("");
  }

  function flipBoard() {
    setBoardOrientation((prev) =>
      prev === "white" ? "black" : "white"
    );
  }
  
  const gameStatus = game.isCheckmate()
    ? "Checkmate"
    : game.isDraw()
    ? "Draw"
    : game.inCheck()
    ? "Check"
    : thinking
    ? "AI is thinking..."
    : game.turn() === "w"
    ? "Your Turn"
    : "AI Turn";

  return (
    <div className="grid lg:grid-cols-[620px_340px] gap-8 justify-center">
      <div>
        <div className="rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(99,102,241,.30)]">
          <Chessboard
            id="live-board"
            position={fen}
            onPieceDrop={onDrop}
            onSquareClick={onSquareClick}
            boardWidth={620}
            boardOrientation={boardOrientation}
            arePiecesDraggable={!thinking}
            animationDuration={300}
            customSquareStyles={{
                ...moveSquares,
              
                ...(lastMove.from && {
                  [lastMove.from]: {
                    backgroundColor: "rgba(99,102,241,.40)",
                  },
                }),
              
                ...(lastMove.to && {
                  [lastMove.to]: {
                    backgroundColor: "rgba(139,92,246,.45)",
                  },
                }),
              
                ...(checkSquare && {
                  [checkSquare]: {
                    background:
                      "radial-gradient(circle, rgba(255,60,60,.95) 25%, rgba(255,0,0,.45) 80%)",
                    boxShadow:
                      "inset 0 0 18px rgba(255,0,0,.85), 0 0 18px rgba(255,0,0,.65)",
                  },
                }),
              }}
          />
        </div>

        <GameControls
          onReset={resetGame}
          onFlip={flipBoard}
        />
      </div>

      <div className="space-y-6">
      <PlayerClock
    name="AI"
    color="Black"
    time={blackTime}
    active={thinking || game.turn() === "b"}
/>

<PlayerClock
    name="You"
    color="White"
    time={whiteTime}
    active={!thinking && game.turn() === "w"}
/>

        <motion.div
          animate={{
            opacity: thinking ? [1, 0.5, 1] : 1,
          }}
          transition={{
            repeat: thinking ? Infinity : 0,
            duration: 1,
          }}
          className="rounded-2xl bg-white/5 border border-white/10 p-5"
        >
          <h2 className="text-2xl font-bold">
            Game Status
          </h2>

          <p className="mt-3 text-indigo-300 text-lg">
            {gameStatus}
          </p>
        </motion.div>

        <CapturedPieces game={game} />

        <MoveHistory history={history} />
      </div>
      <GameOverModal
    open={showGameOver}
    winner={winner}
    result={gameResult}
    onPlayAgain={resetGame}
/>
    </div>
  );
}