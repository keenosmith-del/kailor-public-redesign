import IndustryVisualisation from "./IndustryVisualisation";
import useIndustryAnimation from "./useIndustryAnimation";

import { industryScenes } from "./industryScenes";

import "./Industries.css";

export default function Industries() {
  const animationRef = useIndustryAnimation();

  return (
    <section
      id="industries"
      className="industries"
      aria-labelledby="industries-heading"
    >
      <div className="industries-introduction">
        <h2 id="industries-heading" className="industries-heading">
          industries.
        </h2>

        <p className="industries-description">
          Different industries operate within distinct commercial, operational
          and regulatory environments. We apply our technical expertise within
          these contexts to develop solutions aligned with the organisations
          they serve.
        </p>
      </div>

      <div ref={animationRef} className="industries-motion" aria-hidden="true">
        <div className="industries-stage">
          <div className="industry-copy-stack">
            {industryScenes.map((scene) => (
              <div
                key={scene.title}
                className="industry-copy"
                data-industry-copy=""
              >
                <h3 className="industry-title">{scene.title}</h3>

                <p className="industry-description">{scene.description}</p>
              </div>
            ))}
          </div>

          <IndustryVisualisation />
        </div>

        <div className="industries-progress">
          {industryScenes.map((scene) => (
            <div key={scene.title} className="industries-progress-segment">
              <span
                className="industries-progress-fill"
                data-industry-progress=""
              />
            </div>
          ))}
        </div>
      </div>

      {/* Accessible, non-animated industry content */}

      <ul className="industries-static-list" aria-label="Industries">
        {industryScenes.map((scene) => (
          <li key={scene.title}>
            <h3>{scene.title}</h3>

            <p>{scene.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
