import { FaUndo, FaSyncAlt } from "react-icons/fa";

export default function GameControls({
  onReset,
  onFlip,
}) {
  return (
    <div className="flex gap-4 mt-6">

      <button
        onClick={onReset}
        className="flex-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition py-3 font-semibold flex items-center justify-center gap-2"
      >
        <FaUndo />
        New Game
      </button>

      <button
        onClick={onFlip}
        className="flex-1 rounded-xl bg-violet-600 hover:bg-violet-700 transition py-3 font-semibold flex items-center justify-center gap-2"
      >
        <FaSyncAlt />
        Flip Board
      </button>

    </div>
  );
}