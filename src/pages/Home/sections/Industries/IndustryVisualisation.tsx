import { useId } from "react";

import { industryScenes, createRoutePath } from "./industryScenes";

import "./IndustryVisualisation.css";

export default function IndustryVisualisation() {
  const gridId = useId();

  const initialScene = industryScenes[0];

  return (
    <div className="industry-visualisation">
      <svg
        className="industry-visualisation__svg"
        viewBox="0 0 500 320"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={gridId}
            width="25"
            height="25"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="12.5"
              cy="12.5"
              r="0.8"
              className="industry-grid-point"
            />
          </pattern>
        </defs>

        {/* Technical drawing surface */}

        <rect x="0" y="0" width="500" height="320" fill={`url(#${gridId})`} />

        {/* Shared geometric routes */}

        <g className="industry-routes">
          {initialScene.routes.map((route, index) => (
            <path
              key={`route-${index}`}
              data-industry-route=""
              d={createRoutePath(route)}
            />
          ))}
        </g>

        {/* Route starting points */}

        <g className="industry-nodes">
          {initialScene.routes.map((route, index) => (
            <circle
              key={`start-${index}`}
              data-industry-start=""
              cx={route[0]}
              cy={route[1]}
              r="4.3"
            />
          ))}
        </g>

        {/* Route destination points */}

        <g className="industry-nodes">
          {initialScene.routes.map((route, index) => (
            <circle
              key={`end-${index}`}
              data-industry-end=""
              cx={route[12]}
              cy={route[13]}
              r="4.3"
            />
          ))}
        </g>

        {/* Moving data particles */}

        <g className="industry-particles">
          {initialScene.routes.map((route, index) => (
            <circle
              key={`particle-${index}`}
              data-industry-particle=""
              cx={route[0]}
              cy={route[1]}
              r="3.8"
              opacity="0"
            />
          ))}
        </g>
      </svg>

      {/* Technical labels */}

      <div className="industry-label-stack">
        {industryScenes.map((scene) => (
          <div
            key={scene.title}
            className="industry-labels"
            data-industry-labels=""
          >
            {scene.labels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
