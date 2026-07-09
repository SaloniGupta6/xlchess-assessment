import { motion } from "framer-motion";
import {
  FaPuzzlePiece,
  FaBolt,
  FaChessKnight,
  FaClock,
  FaArrowRight,
} from "react-icons/fa";

import { puzzles } from "../data/puzzles";

export default function PuzzleSection({
  onSelectPuzzle,
}) {
  return (
<section className="relative py-24 px-6 bg-transparent">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold">
            Chess Puzzles
          </h2>

          <p className="mt-5 text-gray-400 max-w-2xl mx-auto">
            Train your tactical vision with carefully selected chess
            puzzles for every skill level.
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">

          {puzzles.map((puzzle) => {

            const color =
              puzzle.difficulty === "Easy"
                ? "from-green-500 to-emerald-600"
                : puzzle.difficulty === "Medium"
                ? "from-yellow-500 to-orange-500"
                : "from-red-500 to-pink-600";

            return (

              <motion.div
                key={puzzle.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: puzzle.id * 0.1,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur"
              >

                <div className={`h-3 bg-gradient-to-r ${color}`} />

                <div className="p-8">

                  <div className="flex items-center gap-4">

                    <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center">

                      <FaPuzzlePiece size={24} />

                    </div>

                    <div>

                      <h3 className="text-2xl font-bold">
                        {puzzle.title}
                      </h3>

                      <p className="text-gray-400">
                        {puzzle.difficulty}
                      </p>

                    </div>

                  </div>

                  <div className="grid grid-cols-3 gap-3 mt-8">

                    <div className="rounded-xl bg-white/5 p-4 text-center">

                      <FaBolt className="mx-auto mb-2" />

                      <p className="text-xs text-gray-400">
                        Rating
                      </p>

                      <p className="font-bold">
                        {puzzle.rating}
                      </p>

                    </div>

                    <div className="rounded-xl bg-white/5 p-4 text-center">

                      <FaChessKnight className="mx-auto mb-2" />

                      <p className="text-xs text-gray-400">
                        Theme
                      </p>

                      <p className="font-bold">
                        Tactical
                      </p>

                    </div>

                    <div className="rounded-xl bg-white/5 p-4 text-center">

                      <FaClock className="mx-auto mb-2" />

                      <p className="text-xs text-gray-400">
                        Time
                      </p>

                      <p className="font-bold">
                        {puzzle.time}
                      </p>

                    </div>

                  </div>

                  <button
                    onClick={() => onSelectPuzzle(puzzle)}
                    className="mt-8 w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 transition py-3 font-semibold flex justify-center items-center gap-2"
                  >
                    Solve Puzzle

                    <FaArrowRight />

                  </button>

                </div>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
}