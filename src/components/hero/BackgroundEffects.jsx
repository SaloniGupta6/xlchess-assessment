import { motion } from "framer-motion";
import { FaChessKnight, FaChessQueen, FaChessKing } from "react-icons/fa";

const pieces = [
  { Icon: FaChessKnight, top: "12%", left: "8%", size: 50, delay: 0 },
  { Icon: FaChessQueen, top: "70%", left: "12%", size: 65, delay: 1.2 },
  { Icon: FaChessKing, top: "25%", right: "10%", size: 55, delay: 0.8 },
  { Icon: FaChessKnight, bottom: "10%", right: "18%", size: 48, delay: 1.5 },
];

const BackgroundEffects = () => {
  return (
    <>
      {/* Main Glow */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute w-[650px] h-[650px] rounded-full bg-indigo-700/20 blur-[160px] top-[-180px] left-1/2 -translate-x-1/2" />

        <div className="absolute w-[450px] h-[450px] rounded-full bg-violet-600/10 blur-[120px] bottom-0 right-0" />

        <div className="absolute w-[350px] h-[350px] rounded-full bg-blue-600/10 blur-[120px] bottom-10 left-0" />
      </div>

      {/* Floating Pieces */}
      {pieces.map(({ Icon, ...piece }, index) => (
        <motion.div
          key={index}
          className="absolute text-white/5 pointer-events-none"
          style={piece}
          animate={{
            y: [0, -25, 0],
            rotate: [0, 8, -8, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: piece.delay,
          }}
        >
          <Icon size={piece.size} />
        </motion.div>
      ))}
    </>
  );
};

export default BackgroundEffects;