import { motion } from "framer-motion";

import {
  FaChessKnight,
  FaPuzzlePiece,
  FaTrophy,
  FaChartLine,
  FaUsers,
  FaBrain,
} from "react-icons/fa";

import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: <FaChessKnight />,
    title: "Play Live",
    description:
      "Challenge players from around the world with smooth matchmaking and real-time multiplayer games.",
  },
  {
    icon: <FaPuzzlePiece />,
    title: "Daily Puzzles",
    description:
      "Improve your tactical vision with fresh puzzles generated every single day.",
  },
  {
    icon: <FaChartLine />,
    title: "Game Analysis",
    description:
      "Review every move using powerful analysis tools and learn from your mistakes.",
  },
  {
    icon: <FaBrain />,
    title: "Chess Lessons",
    description:
      "Interactive lessons designed for beginners, intermediate, and advanced players.",
  },
  {
    icon: <FaUsers />,
    title: "Community",
    description:
      "Join clubs, tournaments and compete with thousands of active players worldwide.",
  },
  {
    icon: <FaTrophy />,
    title: "Global Rankings",
    description:
      "Track your ELO, earn achievements and climb the international leaderboard.",
  },
];

const Features = () => {
  return (
    <section className="relative py-36 overflow-hidden">

      <Container>

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-indigo-400 font-semibold uppercase tracking-[5px]">
            FEATURES
          </p>

          <h2 className="mt-6 text-5xl font-bold">
            Everything You Need
            <br />
            To Master Chess
          </h2>

          <p className="mt-6 text-gray-400 text-lg leading-8">
            Designed with performance, learning, and competition in mind.
            XLChess combines modern technology with beautiful design to
            deliver the best online chess experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              {...feature}
              delay={index * 0.15}
            />
          ))}

        </div>

      </Container>
    </section>
  );
};

export default Features;