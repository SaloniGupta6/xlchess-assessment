import { AnimatePresence, motion } from "framer-motion";
import { FaTrophy, FaRobot, FaHandshake } from "react-icons/fa";

export default function GameOverModal({
  open,
  winner,
  result,
  onPlayAgain,
}) {
  const isPlayerWin = winner.includes("You");
  const isDraw = winner.includes("Draw");

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{
              scale: 0.7,
              opacity: 0,
              y: 30,
            }}
            animate={{
              scale: 1,
              opacity: 1,
              y: 0,
            }}
            exit={{
              scale: 0.7,
              opacity: 0,
              y: 30,
            }}
            transition={{
              duration: 0.35,
            }}
            className="w-[430px] rounded-3xl border border-white/10 bg-[#151B3D] p-8 text-center shadow-[0_0_80px_rgba(99,102,241,.45)]"
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
              className="flex justify-center mb-6"
            >
              {isPlayerWin ? (
                <FaTrophy className="text-6xl text-yellow-400" />
              ) : isDraw ? (
                <FaHandshake className="text-6xl text-green-400" />
              ) : (
                <FaRobot className="text-6xl text-red-400" />
              )}
            </motion.div>

            <h2 className="text-4xl font-bold">
              Game Over
            </h2>

            <p className="mt-4 text-xl text-indigo-300">
              {result}
            </p>

            <h3 className="mt-5 text-3xl font-bold">
              {winner}
            </h3>

            <button
              onClick={onPlayAgain}
              className="mt-8 w-full rounded-xl bg-indigo-600 py-3 font-semibold text-lg transition hover:bg-indigo-700"
            >
              Play Again
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}