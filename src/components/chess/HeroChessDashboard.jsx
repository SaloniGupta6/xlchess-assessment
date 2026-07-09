import { motion } from "framer-motion";
import ChessClock from "./PlayerClock";
import ChessGame from "./ChessGame";
import MoveList from "./MoveList";
import EvaluationBar from "./EvaluationBar";
import ChessInfo from "./ChessInfo";

export default function HeroChessDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: .95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: .8 }}
      className="
      relative
      rounded-3xl
      overflow-hidden
      border border-white/10
      bg-gradient-to-br
      from-[#18214D]/95
      via-[#131B43]/95
      to-[#0E1636]/95
      backdrop-blur-2xl
      shadow-[0_0_80px_rgba(99,102,241,.35)]
      p-7
      "
    >

      {/* Background Grid */}

      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* LIVE Badge */}

      <div className="relative z-10 flex justify-between items-center mb-6">

        <div className="flex items-center gap-3">

          <motion.div
            animate={{
              scale: [1, 1.4, 1],
              opacity: [1, .6, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.2,
            }}
            className="w-3 h-3 rounded-full bg-red-500"
          />

          <span className="font-semibold tracking-widest text-red-400">
            LIVE SHOWCASE
          </span>

        </div>

        <div className="text-indigo-300 text-sm">
          Ruy Lopez Opening
        </div>

      </div>

      <ChessClock />

      <div className="mt-6">
        <ChessGame />
      </div>

      <EvaluationBar />

      <MoveList />

      <ChessInfo />

    </motion.div>
  );
}