import { motion } from "framer-motion";

const FeatureCard = ({
  icon,
  title,
  description,
  delay,
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 60,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay,
      }}
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      className="
      relative
      rounded-3xl
      overflow-hidden
      p-8
      border
      border-white/10
      bg-white/5
      backdrop-blur-xl
      group
      transition-all
      duration-500
      "
    >
      {/* Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-indigo-500/20 to-violet-500/20" />

      <motion.div
        whileHover={{
          rotate: 10,
          scale: 1.2,
        }}
        className="relative z-10 text-5xl text-indigo-400"
      >
        {icon}
      </motion.div>

      <h3 className="relative z-10 mt-6 text-2xl font-bold">
        {title}
      </h3>

      <p className="relative z-10 mt-4 text-gray-400 leading-8">
        {description}
      </p>
    </motion.div>
  );
};

export default FeatureCard;