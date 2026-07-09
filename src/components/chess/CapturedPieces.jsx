import {
    FaChessPawn,
    FaChessKnight,
    FaChessBishop,
    FaChessRook,
    FaChessQueen,
  } from "react-icons/fa";
  
  const initialPieces = {
    w: {
      p: 8,
      n: 2,
      b: 2,
      r: 2,
      q: 1,
    },
    b: {
      p: 8,
      n: 2,
      b: 2,
      r: 2,
      q: 1,
    },
  };
  
  const icons = {
    p: FaChessPawn,
    n: FaChessKnight,
    b: FaChessBishop,
    r: FaChessRook,
    q: FaChessQueen,
  };
  
  export default function CapturedPieces({ game }) {
    // Prevent crash while game is initializing
    if (!game || typeof game.board !== "function") {
      return (
        <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
          <h2 className="text-xl font-bold mb-5">
            Captured Pieces
          </h2>
  
          <p className="text-gray-400">
            No captured pieces yet.
          </p>
        </div>
      );
    }
  
    const current = {
      w: {
        p: 0,
        n: 0,
        b: 0,
        r: 0,
        q: 0,
      },
      b: {
        p: 0,
        n: 0,
        b: 0,
        r: 0,
        q: 0,
      },
    };
  
    game.board().forEach((row) => {
      row.forEach((piece) => {
        if (!piece) return;
  
        // Ignore kings
        if (piece.type === "k") return;
  
        current[piece.color][piece.type]++;
      });
    });
  
    const whiteCaptured = [];
    const blackCaptured = [];
  
    Object.keys(initialPieces.w).forEach((piece) => {
      const whiteMissing =
        initialPieces.w[piece] - current.w[piece];
  
      const blackMissing =
        initialPieces.b[piece] - current.b[piece];
  
      for (let i = 0; i < whiteMissing; i++) {
        whiteCaptured.push(piece);
      }
  
      for (let i = 0; i < blackMissing; i++) {
        blackCaptured.push(piece);
      }
    });
  
    return (
      <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
  
        <h2 className="text-2xl font-bold mb-6">
          Captured Pieces
        </h2>
  
        {/* White Pieces Lost */}
  
        <div className="mb-6">
  
          <p className="text-sm text-gray-400 mb-3">
            White Lost
          </p>
  
          <div className="flex flex-wrap gap-3 text-red-300 text-2xl min-h-[32px]">
            {whiteCaptured.length === 0 ? (
              <span className="text-gray-500 text-base">
                None
              </span>
            ) : (
              whiteCaptured.map((piece, index) => {
                const Icon = icons[piece];
                return <Icon key={`w-${index}`} />;
              })
            )}
          </div>
  
        </div>
  
        {/* Black Pieces Lost */}
  
        <div>
  
          <p className="text-sm text-gray-400 mb-3">
            Black Lost
          </p>
  
          <div className="flex flex-wrap gap-3 text-green-300 text-2xl min-h-[32px]">
            {blackCaptured.length === 0 ? (
              <span className="text-gray-500 text-base">
                None
              </span>
            ) : (
              blackCaptured.map((piece, index) => {
                const Icon = icons[piece];
                return <Icon key={`b-${index}`} />;
              })
            )}
          </div>
  
        </div>
  
      </div>
    );
  }