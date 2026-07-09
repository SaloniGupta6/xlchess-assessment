import { motion } from "framer-motion";
import {
  FaChessKnight,
  FaChessQueen,
  FaChessKing,
  FaChessRook,
  FaChessPawn,
  FaChessBishop,
} from "react-icons/fa";
import { useMemo } from "react";

const pieces = [
  { Icon: FaChessKnight, top: "8%", left: "8%", size: 70, delay: 0 },
  { Icon: FaChessQueen, top: "18%", right: "12%", size: 90, delay: 1 },
  { Icon: FaChessKing, top: "65%", left: "6%", size: 80, delay: 2 },
  { Icon: FaChessPawn, top: "80%", right: "10%", size: 65, delay: 3 },
  { Icon: FaChessRook, top: "45%", right: "3%", size: 75, delay: 4 },
  { Icon: FaChessBishop, top: "35%", left: "22%", size: 55, delay: 5 },
  { Icon: FaChessKnight, top: "72%", left: "32%", size: 60, delay: 6 },
  { Icon: FaChessQueen, top: "10%", left: "50%", size: 60, delay: 7 },
];

export default function AnimatedBackground() {
  const stars = useMemo(() => {
    return Array.from({ length: 45 }, () => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 5,
    }));
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">

      {/* Base Background */}
      <div className="absolute inset-0 bg-transparent" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      {/* Center Glow */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-indigo-700/20 blur-[180px]"
      />

      {/* Right Glow */}
      <motion.div
        animate={{
          x: [-25, 25, -25],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 w-[700px] h-[700px] rounded-full bg-violet-600/20 blur-[170px]"
      />

      {/* Left Glow */}
      <motion.div
        animate={{
          x: [20, -20, 20],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
        }}
        className="absolute bottom-0 left-0 w-[650px] h-[650px] rounded-full bg-cyan-500/10 blur-[170px]"
      />

      {/* Floating Chess Pieces */}
      {pieces.map((piece, index) => {
        const Icon = piece.Icon;

        return (
          <motion.div
            key={index}
            style={{
              top: piece.top,
              left: piece.left,
              right: piece.right,
            }}
            className="absolute text-white/5"
            animate={{
              y: [0, -30, 0],
              rotate: [-8, 8, -8],
            }}
            transition={{
              duration: 8 + index,
              repeat: Infinity,
              delay: piece.delay,
            }}
          >
            <Icon size={piece.size} />
          </motion.div>
        );
      })}

      {/* Stars */}
      {stars.map((star, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-white/20"
          style={{
            width: 2,
            height: 2,
            left: `${star.left}%`,
            top: `${star.top}%`,
          }}
          animate={{
            opacity: [0.2, 0.9, 0.2],
            scale: [1, 2, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
          }}
        />
      ))}

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_45%,rgba(2,6,23,0.75)_100%)]" />
    </div>
  );
}