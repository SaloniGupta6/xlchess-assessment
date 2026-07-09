import Container from "../layout/Container";
import HeroBoard from "./HeroBoard";
import HeroContent from "./HeroContent";
import BackgroundEffects from "./BackgroundEffects";
import AnimatedBackground from "../background/AnimatedBackground";

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-28 overflow-hidden hero-grid">

      <AnimatedBackground />

      <BackgroundEffects />

      <Container>

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <HeroContent />

          <div id="demo">
            <HeroBoard />
          </div>

        </div>

      </Container>

    </section>
  );
};

export default Hero;