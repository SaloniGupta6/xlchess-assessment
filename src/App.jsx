import { useState } from "react";

import AnimatedBackground from "./components/background/AnimatedBackground";

import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import Features from "./components/features/Features";
import LiveMatch from "./components/chess/LiveMatch";
import PuzzleSection from "./components/PuzzleSection";
import PuzzleMode from "./components/PuzzleMode";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  const [selectedPuzzle, setSelectedPuzzle] = useState(null);

  return (
    <main className="relative min-h-screen overflow-x-hidden text-white">

      {/* Global Background */}
      <AnimatedBackground />

      {/* Navigation */}
      <Navbar />

      {/* Hero */}
      <section id="home">
        <Hero />
      </section>

      {/* Features */}
      <section id="features">
        <Features />
      </section>

      {/* Play */}
      <section id="play">
        <LiveMatch />
      </section>

      {/* Puzzles */}
      <section id="puzzles">
        {!selectedPuzzle ? (
          <PuzzleSection
            onSelectPuzzle={setSelectedPuzzle}
          />
        ) : (
          <PuzzleMode
            puzzle={selectedPuzzle}
            onClose={() => setSelectedPuzzle(null)}
          />
        )}
      </section>

      {/* Contact */}
      <section id="contact">
        <ContactSection />
      </section>

      {/* Footer */}
      <Footer />

    </main>
  );
}

export default App;