import { motion } from "framer-motion";
import { FaChessKnight } from "react-icons/fa";

export default function Logo() {
  return (
    <motion.a
      href="#home"
      whileHover={{
        scale: 1.05,
      }}
      className="flex items-center gap-3 cursor-pointer"
    >

      <motion.div
        animate={{
          rotate: [0, 8, 0, -8, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="
        w-12
        h-12
        rounded-xl
        bg-gradient-to-br
        from-indigo-500
        to-violet-600
        flex
        items-center
        justify-center
        shadow-lg
        shadow-indigo-500/40
        "
      >
        <FaChessKnight className="text-white text-2xl" />
      </motion.div>

      <div>

        <h2 className="text-2xl font-bold">
          XLChess
        </h2>

        <p className="text-sm text-gray-400">
          Excel at Chess
        </p>

      </div>

    </motion.a>
  );
}