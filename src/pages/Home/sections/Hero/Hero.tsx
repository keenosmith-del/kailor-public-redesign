import Wordmark from "../../../../components/brand/Wordmark";
import Button from "../../../../components/ui/Button/Button";

import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-content">
        <Wordmark size="hero" />

        <div className="hero-introduction">
          <h1 id="hero-heading" className="hero-heading">
            technology consultancy and engineering.
          </h1>

          <p className="hero-description">
            We work with organisations across industries to understand business
            challenges, define technology strategies and engineer solutions from
            concept through implementation.
          </p>
        </div>

        <div className="hero-actions">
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
