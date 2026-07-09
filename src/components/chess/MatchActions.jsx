import { FaFlag, FaUndo, FaHandshake } from "react-icons/fa";

export default function MatchActions() {
  return (
    <div className="grid grid-cols-3 gap-4 mt-6">

      <button className="
        py-3
        rounded-xl
        bg-indigo-600
        hover:bg-indigo-500
        transition
      ">
        <FaUndo className="mx-auto mb-2" />

        Undo
      </button>

      <button className="
        py-3
        rounded-xl
        bg-green-600
        hover:bg-green-500
        transition
      ">
        <FaHandshake className="mx-auto mb-2" />

        Draw
      </button>

      <button className="
        py-3
        rounded-xl
        bg-red-600
        hover:bg-red-500
        transition
      ">
        <FaFlag className="mx-auto mb-2" />

        Resign
      </button>

    </div>
  );
}