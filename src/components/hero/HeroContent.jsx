import { motion } from "framer-motion";
import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";
const HeroContent = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-2xl"
    >
      <p className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-semibold tracking-wide">
        ♟ Modern Online Chess Platform
      </p>

      <h1 className="mt-8 text-5xl md:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight">
        Build the Future
        <br />

        <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
          of Online Chess
        </span>
      </h1>

      <p className="mt-8 text-lg leading-8 text-gray-300 max-w-xl">
  Challenge players worldwide, sharpen your tactics with interactive puzzles,
  analyze every move using advanced tools, and experience a modern chess
  platform designed for beginners and masters alike.
</p>

      <HeroButtons />
      <HeroStats />

    </motion.div>
  );
};

export default HeroContent;