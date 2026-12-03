import "./Approach.css";

const stages = [
  {
    number: "01",
    title: "Understand",
    description:
      "Establish business context, objectives, requirements and technical constraints.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "Develop a clear technology strategy, solution architecture and implementation plan.",
  },
  {
    number: "03",
    title: "Engineer",
    description:
      "Design, develop, integrate and validate solutions against defined requirements.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Implement solutions within the organisation and support their ongoing effectiveness.",
  },
];

export default function Approach() {
  return (
    <section
      id="approach"
      className="approach"
      aria-labelledby="approach-heading"
    >
      <div className="approach-introduction">
        <h2 id="approach-heading" className="approach-heading">
          our approach.
        </h2>

        <p className="approach-description">
          Every engagement begins with an understanding of the organisation, its
          objectives and the challenges it faces. Our approach brings together
          business understanding, technical expertise and structured execution.
        </p>
      </div>

      <div className="approach-process">
        <div className="approach-track" aria-hidden="true" />

        <div className="approach-progress" aria-hidden="true" />

        <ol
          className="approach-stages"
          aria-label="Our engagement approach"
          tabIndex={0}
        >
          {stages.map((stage) => (
            <li key={stage.number} className="approach-stage">
              <span className="approach-stage-number" aria-hidden="true">
                {stage.number}
              </span>

              <span className="approach-stage-node" aria-hidden="true" />

              <h3 className="approach-stage-title">{stage.title}</h3>

              <p className="approach-stage-description">{stage.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
