import { FaBrain } from "react-icons/fa";
import { motion } from "framer-motion";

export default function ChessInfo() {

  return (

    <motion.div

      whileHover={{
        scale: 1.02,
      }}

      className="
      mt-8
      rounded-2xl
      border border-white/10
      bg-white/5
      p-5
      "

    >

      <div className="flex items-center gap-3 mb-3">

        <FaBrain className="text-indigo-400 text-xl" />

        <h3 className="font-bold text-lg">
          AI Coach
        </h3>

      </div>

      <p className="text-gray-300 leading-7">

        White controls the center and has completed development
        more efficiently. Consider expanding on the queenside
        while maintaining pressure on Black's king.

      </p>

    </motion.div>

  );

}