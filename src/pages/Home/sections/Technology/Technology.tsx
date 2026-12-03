import Button from "../../../../components/ui/Button/Button";

import WorkspaceVisualisation from "./WorkspaceVisualisation";

import "./Technology.css";

export default function Technology() {
  return (
    <section
      id="technology"
      className="technology"
      aria-labelledby="technology-heading"
    >
      <WorkspaceVisualisation />

      <div className="technology-content">
        <div className="technology-introduction">
          <h2 id="technology-heading" className="technology-heading">
            our technology.
          </h2>

          <p className="technology-description">
            Alongside our consultancy and engineering services, we develop
            technology that brings intelligence, collaboration and structured
            delivery into the way organisations approach complex business
            challenges.
          </p>
        </div>

        <div className="technology-product">
          <h3 className="technology-product-heading">kailor workspace.</h3>

          <p className="technology-product-description">
            An intelligent workspace designed to connect business discovery,
            technical analysis, solution development and professional service
            delivery within a single environment.
          </p>

          <Button
            variant="inverse"
            href="/products/workspace"
            className="technology-cta"
          >
            explore workspace
          </Button>
        </div>
      </div>
    </section>
  );
}
