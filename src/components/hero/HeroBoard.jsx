import { motion } from "framer-motion";
import AnimatedHeroBoard from "../chess/AnimatedHeroBoard";
import useMouseParallax from "../../hooks/useMouseParallax";

const HeroBoard = () => {
  const offset = useMouseParallax(15);

  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{
        opacity: 1,
        x: offset.x,
        y: offset.y,
      }}
      transition={{
        duration: 0.8,
      }}
      className="relative flex justify-center"
    >
      {/* Glow */}

      <div className="absolute w-[700px] h-[700px] rounded-full bg-indigo-600/20 blur-[180px]" />

      <div className="absolute w-[350px] h-[350px] rounded-full bg-violet-600/20 blur-[120px]" />

      {/* Card */}

      <div
        className="
        relative
        rounded-[32px]
        p-6
        border border-white/10
        bg-[#161D43]/90
        backdrop-blur-xl
        shadow-[0_0_80px_rgba(99,102,241,.3)]
        "
      >
        <AnimatedHeroBoard />
      </div>
    </motion.div>
  );
};

export default HeroBoard;