import { motion } from "framer-motion";

export default function PlayerClock({
  name,
  color,
  time,
  active,
}) {
  function format(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  return (
    <motion.div
      animate={
        active
          ? {
              scale: [1, 1.02, 1],
              boxShadow: [
                "0 0 0 rgba(99,102,241,0)",
                "0 0 30px rgba(99,102,241,.55)",
                "0 0 0 rgba(99,102,241,0)",
              ],
            }
          : {}
      }
      transition={{
        duration: 1.3,
        repeat: active ? Infinity : 0,
      }}
      className={`rounded-2xl border p-5 transition-all ${
        active
          ? "border-indigo-500 bg-indigo-500/10"
          : "border-white/10 bg-white/5"
      }`}
    >
      <p className="text-gray-400 text-sm">
        {color}
      </p>

      <h3 className="text-3xl font-bold mt-1">
        {name}
      </h3>

      <div
        className={`mt-5 text-5xl font-mono font-bold tracking-widest ${
          active
            ? "text-white"
            : "text-gray-300"
        }`}
      >
        {format(time)}
      </div>

      {active && (
        <motion.div
          className="mt-4 h-2 rounded-full bg-indigo-500"
          animate={{
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            repeat: Infinity,
            duration: 1,
          }}
        />
      )}
    </motion.div>
  );
}