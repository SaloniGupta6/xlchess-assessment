import { motion } from "framer-motion";
import { FaArrowRight, FaPlay } from "react-icons/fa";

export default function HeroButtons() {

  const scrollToPlay = () => {
    document
      .querySelector("#play")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  const scrollToFeatures = () => {
    document
      .querySelector("#features")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <div className="mt-10 flex flex-wrap gap-5">

      <motion.button
        whileHover={{
          scale: 1.04,
        }}
        whileTap={{
          scale: 0.95,
        }}
        onClick={scrollToPlay}
        className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-600 flex items-center gap-3 font-semibold"
      >
        Play Now

        <FaArrowRight />
      </motion.button>

      <motion.button
        whileHover={{
          scale: 1.04,
        }}
        whileTap={{
          scale: 0.95,
        }}
        onClick={scrollToFeatures}
        className="px-8 py-4 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-xl flex items-center gap-3"
      >
        <FaPlay />

        Watch Demo
      </motion.button>

    </div>
  );
}