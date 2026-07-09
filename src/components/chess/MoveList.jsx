import { motion } from "framer-motion";

const moves = [
  "e4",
  "e5",
  "Nf3",
  "Nc6",
  "Bb5",
  "a6",
  "Ba4",
  "Nf6",
  "O-O",
  "Be7",
];

export default function MoveList() {
  return (
    <div className="mt-6">

      <h3 className="font-semibold text-lg mb-4">
        Move List
      </h3>

      <div className="grid grid-cols-2 gap-2">

        {moves.map((move, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.05,
            }}
            className="rounded-lg bg-white/5 border border-white/10 px-3 py-2"
          >
            {index + 1}. {move}
          </motion.div>
        ))}

      </div>

    </div>
  );
}