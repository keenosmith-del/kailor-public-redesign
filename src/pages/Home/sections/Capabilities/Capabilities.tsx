import "./Capabilities.css";

import Button from "../../../../components/ui/Button/Button";

const capabilities = [
  {
    title: "Technology strategy and advisory",
    description:
      "Technology assessment, architecture, requirements discovery and strategic planning.",
  },
  {
    title: "Software engineering",
    description:
      "Design and development of custom applications, platforms and enterprise software.",
  },
  {
    title: "Artificial intelligence and automation",
    description:
      "Applied AI, intelligent systems, agentic applications and business process automation.",
  },
  {
    title: "Enterprise systems and integration",
    description:
      "Connecting applications, data, infrastructure and business-critical systems.",
  },
  {
    title: "Cloud and digital infrastructure",
    description:
      "Cloud architecture, deployment, infrastructure engineering and operational reliability.",
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="capabilities"
      aria-labelledby="capabilities-heading"
    >
      <div className="capabilities-introduction">
        <h2 id="capabilities-heading" className="capabilities-heading">
          our capabilities.
        </h2>

        <p className="capabilities-description">
          We combine strategic advisory and technical expertise to design,
          develop, integrate and improve the technology that organisations
          depend on.
        </p>

        <Button
          variant="primary"
          href="/capabilities"
          className="capabilities-cta"
        >
          view all
        </Button>
      </div>

      <ul
        className="capabilities-list"
        aria-label="Technology capabilities"
        tabIndex={0}
      >
        {capabilities.map((capability) => (
          <li key={capability.title} className="capability-item">
            <h3 className="capability-title">{capability.title}</h3>

            <p className="capability-description">{capability.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
