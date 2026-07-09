import { useEffect, useState } from "react";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaRedo,
  FaTimes,
} from "react-icons/fa";

export default function PuzzleMode({
  puzzle,
  onClose,
}) {
  if (!puzzle) return null;

  const [game, setGame] = useState(new Chess());

  const [currentStep, setCurrentStep] = useState(0);

  const [status, setStatus] = useState("");

  const [solved, setSolved] = useState(false);

  useEffect(() => {
    const chess = new Chess(puzzle.fen);

    setGame(chess);

    setCurrentStep(0);

    setSolved(false);

    setStatus("");
  }, [puzzle]);

  function resetPuzzle() {
    const chess = new Chess(puzzle.fen);

    setGame(chess);

    setCurrentStep(0);

    setSolved(false);

    setStatus("");
  }

  function onDrop(sourceSquare, targetSquare) {
    if (solved) return false;

    const moveString = sourceSquare + targetSquare;

    const expected = puzzle.solution[currentStep];

    if (moveString !== expected) {
      setStatus("❌ Wrong move. Try again.");

      return false;
    }

    const chess = new Chess(game.fen());

    const move = chess.move({
      from: sourceSquare,
      to: targetSquare,
      promotion: "q",
    });

    if (!move) return false;

    setGame(chess);

    const nextStep = currentStep + 1;

    if (nextStep >= puzzle.solution.length) {
      setSolved(true);

      setStatus("🎉 Puzzle Solved!");

      return true;
    }

    setCurrentStep(nextStep);

    setStatus("✅ Correct!");

    setTimeout(() => {
      const reply = puzzle.solution[nextStep];

      if (!reply) return;

      chess.move({
        from: reply.substring(0, 2),
        to: reply.substring(2, 4),
        promotion: "q",
      });

      setGame(new Chess(chess.fen()));

      const afterReply = nextStep + 1;

      setCurrentStep(afterReply);

      if (afterReply >= puzzle.solution.length) {
        setSolved(true);

        setStatus("🎉 Puzzle Solved!");
      }
    }, 700);

    return true;
  }

  const progress =
    (currentStep / puzzle.solution.length) * 100;

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center mb-10">

          <div>

            <h2 className="text-5xl font-bold">
              {puzzle.title}
            </h2>

            <p className="text-gray-400 mt-3">
              {puzzle.description}
            </p>

          </div>

          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 flex items-center gap-2"
          >
            <FaTimes />
            Close
          </button>

        </div>

        <div className="grid lg:grid-cols-[620px_320px] gap-10">

          <div className="flex justify-center">

            <Chessboard
              position={game.fen()}
              boardWidth={600}
              onPieceDrop={onDrop}
            />

          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >

            <div className="rounded-3xl bg-white/5 border border-white/10 p-6">

              <h3 className="text-2xl font-bold mb-5">
                Progress
              </h3>

              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">

                <div
                  className="h-full bg-indigo-500 transition-all"
                  style={{
                    width: `${progress}%`,
                  }}
                />

              </div>

              <p className="mt-4 text-gray-300">
                Step {currentStep + 1} of{" "}
                {puzzle.solution.length}
              </p>

            </div>

            <div className="rounded-3xl bg-white/5 border border-white/10 p-6">

              <h3 className="text-2xl font-bold mb-5">
                Status
              </h3>

              <p
                className={`text-lg ${
                  solved
                    ? "text-green-400"
                    : "text-indigo-300"
                }`}
              >
                {status || "Make the best move."}
              </p>

            </div>

            {solved && (
              <motion.div
                initial={{
                  scale: 0.8,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                className="rounded-3xl bg-green-600/20 border border-green-500 p-6 text-center"
              >
                <FaCheckCircle
                  size={48}
                  className="mx-auto mb-4 text-green-400"
                />

                <h2 className="text-3xl font-bold">
                  Puzzle Solved!
                </h2>

                <p className="text-gray-300 mt-2">
                  Excellent tactical play.
                </p>

              </motion.div>
            )}

            <button
              onClick={resetPuzzle}
              className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 font-semibold flex justify-center items-center gap-2"
            >
              <FaRedo />
              Reset Puzzle
            </button>

          </motion.div>

        </div>

      </div>
    </section>
  );
}