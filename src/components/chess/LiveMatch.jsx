import { motion } from "framer-motion";
import Container from "../layout/Container";
import LiveBoard from "./LiveBoard";
import MoveHistory from "./MoveHistory";
import PlayerCard from "./PlayerCard";
import GameStatus from "./GameStatus";
import EvaluationBar from "./EvaluationBar";
import CapturedPieces from "./CapturedPieces";
import { Chess } from "chess.js";

export default function LiveMatch() {
  return (
    <section
      id="play"
      className="relative py-32 overflow-hidden"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.3em] text-indigo-400 text-sm">
            LIVE MATCH
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Play Chess
            <span className="block text-indigo-400">
              In Real Time
            </span>
          </h2>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Challenge the AI and experience a modern online chess interface.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[50px_1.4fr_.8fr] gap-8">

    <EvaluationBar />

    <LiveBoard />

    <div className="space-y-6">

        <PlayerCard
            name="You"
            rating="1480"
            isWhite
            turn
        />

        <PlayerCard
            name="AI"
            rating="1600"
        />

        <GameStatus game={new Chess()} />

        <CapturedPieces />

        <MoveHistory history={[]} />

    </div>

</div>
        
      </Container>
    </section>
  );
}