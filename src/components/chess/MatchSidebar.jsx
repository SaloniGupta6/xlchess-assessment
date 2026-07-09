import { motion } from "framer-motion";

const moves = [
  "1. e4",
  "...e5",
  "2. Nf3",
  "...Nc6",
  "3. Bb5",
  "...a6",
  "4. Ba4",
  "...Nf6",
  "5. O-O",
  "...Be7",
];

export default function MatchSidebar() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="rounded-[32px] border border-white/10 bg-[#151B3D] p-6 shadow-[0_0_60px_rgba(99,102,241,.25)]"
    >
      <h3 className="text-2xl font-bold mb-6">
        Live Analysis
      </h3>

      {/* Engine Evaluation */}

      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>Engine Evaluation</span>
          <span>+0.8</span>
        </div>

        <div className="w-full h-3 rounded-full bg-[#242C55] overflow-hidden">
          <div className="w-[58%] h-full bg-gradient-to-r from-indigo-500 to-violet-500" />
        </div>

        <p className="mt-3 text-gray-400 text-sm">
          White has a slight positional advantage.
        </p>
      </div>

      {/* Opening */}

      <div className="mb-8">
        <p className="text-gray-400 text-sm">
          Opening
        </p>

        <h4 className="text-xl font-semibold mt-1">
          Ruy Lopez
        </h4>
      </div>

      {/* Move List */}

      <div>
        <h4 className="font-semibold mb-4">
          Move History
        </h4>

        <div className="grid grid-cols-2 gap-2">

          {moves.map((move) => (
            <div
              key={move}
              className="rounded-xl bg-[#1F274D] py-3 px-4 text-center"
            >
              {move}
            </div>
          ))}

        </div>
      </div>
    </motion.div>
  );
}