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
      className="relative flex justify-center items-center"
    >
      {/* Large Background Glow */}
      <div className="absolute w-[750px] h-[750px] rounded-full bg-indigo-600/20 blur-[180px]" />

      {/* Secondary Glow */}
      <div className="absolute w-[420px] h-[420px] rounded-full bg-violet-600/20 blur-[140px]" />

      {/* Chess Board Card */}
      <div
        className="
          relative
          rounded-[32px]
          p-6
          border
          border-white/10
          bg-[#161D43]/90
          backdrop-blur-xl
          shadow-[0_0_80px_rgba(99,102,241,.35)]
        "
      >
        {/* Responsive Board Size */}
        <div className="w-[360px] sm:w-[450px] md:w-[520px] lg:w-[620px] xl:w-[660px]">
          <AnimatedHeroBoard />
        </div>
      </div>
    </motion.div>
  );
};

export default HeroBoard;