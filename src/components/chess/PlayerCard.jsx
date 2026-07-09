import { FaUser, FaRobot } from "react-icons/fa";

export default function PlayerCard({
  name,
  rating,
  isWhite,
  turn,
}) {
  return (
    <div
      className={`rounded-2xl border p-5 transition-all duration-300 ${
        turn
          ? "border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/20"
          : "border-white/10 bg-white/5"
      }`}
    >
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
          {name === "AI" ? (
            <FaRobot size={24} />
          ) : (
            <FaUser size={22} />
          )}
        </div>

        <div>
          <h3 className="font-bold text-lg">{name}</h3>

          <p className="text-gray-400">
            {rating}
          </p>

          <p className="text-sm text-indigo-300 mt-1">
            {isWhite ? "White Pieces" : "Black Pieces"}
          </p>
        </div>
      </div>
    </div>
  );
}