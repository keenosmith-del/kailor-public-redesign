import { useCallback, useState } from "react";

import Wordmark from "../../../../components/brand/Wordmark";
import Button from "../../../../components/ui/Button/Button";
import StreamedText from "../../../../components/animation/StreamedText/StreamedText";

import "./Hero.css";

const HERO_HEADING = "technology consultancy and engineering.";

export default function Hero() {
  const [reduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const [headingComplete, setHeadingComplete] = useState(reduceMotion);

  const handleHeadingComplete = useCallback(() => {
    setHeadingComplete(true);
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-content">
        <Wordmark size="hero" />

        <div className="hero-introduction">
          <h1 id="hero-heading" className="hero-heading">
            <StreamedText
              text={HERO_HEADING}
              initialDelay={600}
              characterDelay={55}
              animate={!reduceMotion}
              onComplete={handleHeadingComplete}
            />
          </h1>

          <p className="hero-description">
            We work with organisations across industries to understand business
            challenges, define technology strategies and engineer solutions from
            concept through implementation.
          </p>
        </div>

        <div
          className={`hero-actions${
            headingComplete ? " hero-actions--visible" : ""
          }`}
          inert={!headingComplete}
        >
          <Button variant="primary" href="/capabilities">
            explore capabilities
          </Button>

          <Button variant="secondary" href="/contact">
            discuss a project
          </Button>
        </div>
      </div>
    </section>
  );
}
