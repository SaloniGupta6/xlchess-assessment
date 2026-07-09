import { motion } from "framer-motion";
import { FaRobot } from "react-icons/fa";

export default function AICoach() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.7 }}
      className="
      mt-6
      rounded-2xl
      border border-indigo-500/20
      bg-gradient-to-br
      from-indigo-500/10
      to-violet-500/10
      backdrop-blur-xl
      p-5
      "
    >
      <div className="flex items-center gap-3">

        <FaRobot className="text-2xl text-indigo-400" />

        <div>

          <h3 className="font-semibold">
            AI Coach
          </h3>

          <p className="text-sm text-gray-400">
            Suggested move
          </p>

        </div>

      </div>

      <div className="mt-5">

        <p className="text-2xl font-bold text-indigo-300">
          Nf3
        </p>

        <p className="mt-2 text-gray-400 leading-7">
          Develop your knight while controlling the center and preparing kingside castling.
        </p>

      </div>
    </motion.div>
  );
}