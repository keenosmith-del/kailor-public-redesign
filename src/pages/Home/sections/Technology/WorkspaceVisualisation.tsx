import { useId } from "react";

import useWorkspaceAnimation from "./useWorkspaceAnimation";

import "./WorkspaceVisualisation.css";

const analysisRequirements = [
  "Current processes",
  "System dependencies",
  "Business constraints",
];

const architectureNodes = [
  { x: 28, label: "input" },
  { x: 112, label: "process" },
  { x: 196, label: "output" },
];

export default function WorkspaceVisualisation() {
  const gridId = useId();

  const visualisationRef = useWorkspaceAnimation();

  return (
    <div className="workspace-visualisation">
      <svg
        ref={visualisationRef}
        className="workspace-visualisation__svg"
        viewBox="0 0 640 520"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={gridId}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="12" cy="12" r="0.7" className="workspace-grid-point" />
          </pattern>
        </defs>

        {/* Technical drawing surface */}

        <rect width="640" height="520" fill={`url(#${gridId})`} />

        {/* Connections between workspace interfaces */}

        <g className="workspace-connections">
          {Array.from({ length: 3 }, (_, index) => (
            <g key={index} data-workspace-connection="" opacity="0">
              <path
                data-connection-track=""
                className="workspace-connection-track"
                d="M 276 260 L 338 190"
              />

              <path
                data-connection-signal=""
                className="workspace-connection-signal"
                d="M 276 260 L 338 190"
                pathLength={100}
              />
            </g>
          ))}
        </g>

        {/* Business discovery interface */}

        <g data-workspace-chat="" transform="translate(173 124)">
          <rect
            width="254"
            height="272"
            rx="12"
            className="workspace-panel workspace-panel--chat"
          />

          <text x="20" y="28" className="workspace-label">
            project workspace
          </text>

          <path d="M 20 44 H 234" className="workspace-divider" />

          <text x="20" y="74" className="workspace-panel-title">
            Business discovery
          </text>

          <rect
            x="20"
            y="91"
            width="214"
            height="52"
            rx="8"
            className="workspace-message"
          />

          <g className="workspace-body-text">
            <text x="32" y="112">
              How can we reduce manual
            </text>

            <text x="32" y="129">
              processing across our systems?
            </text>
          </g>

          {/* Streamed workspace response */}

          <g data-workspace-response="" opacity="0">
            <circle
              cx="27"
              cy="168"
              r="5"
              className="workspace-response-indicator"
            />

            <g className="workspace-response-text">
              <text x="42" y="172" data-response-line="" />

              <text x="42" y="189" data-response-line="" />

              <text x="42" y="206" data-response-line="" />
            </g>
          </g>

          <rect
            x="20"
            y="226"
            width="214"
            height="27"
            rx="7"
            className="workspace-input"
          />

          <text x="32" y="243" className="workspace-small-text">
            Continue discovery
          </text>
        </g>

        {/* Living technical analysis */}

        <g
          data-workspace-analysis=""
          transform="translate(373 100)"
          opacity="0"
        >
          <rect
            width="270"
            height="180"
            rx="10"
            className="workspace-panel workspace-panel--analysis"
          />

          <text x="19" y="28" className="workspace-label">
            living analysis
          </text>

          <text x="19" y="52" className="workspace-panel-title">
            Technical requirements
          </text>

          <path d="M 19 66 H 251" className="workspace-divider" />

          {analysisRequirements.map((requirement, index) => (
            <g key={requirement} data-analysis-row="" opacity="0">
              <circle
                cx="24"
                cy={87 + index * 30}
                r="3"
                className="workspace-requirement-marker"
              />

              <text x="36" y={91 + index * 30} className="workspace-body-text">
                {requirement}
              </text>
            </g>
          ))}
        </g>

        {/* Technical solution proposal */}

        <g
          data-workspace-proposal=""
          transform="translate(362 290)"
          opacity="0"
        >
          <rect
            width="270"
            height="128"
            rx="10"
            className="workspace-panel workspace-panel--proposal"
          />

          <text x="19" y="25" className="workspace-label">
            proposed solution
          </text>

          <text x="19" y="48" className="workspace-panel-title">
            Integrated workflow
          </text>

          {/* Progressively constructed connections */}

          <g className="workspace-architecture-links">
            <path
              data-architecture-link=""
              d="M 74 82 H 112"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset="100"
              opacity="0"
            />

            <path
              data-architecture-link=""
              d="M 158 82 H 196"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset="100"
              opacity="0"
            />
          </g>

          {/* Progressively constructed architecture nodes */}

          {architectureNodes.map((node, index) => (
            <g key={node.label} data-architecture-node="" opacity="0">
              <rect
                x={node.x}
                y="66"
                width="46"
                height="32"
                rx="5"
                className="workspace-architecture-node"
              />

              {index === 0 && (
                <g className="workspace-architecture-icon">
                  <path d={`M ${node.x + 14} 76 H ${node.x + 32}`} />

                  <path d={`M ${node.x + 14} 82 H ${node.x + 28}`} />

                  <path d={`M ${node.x + 14} 88 H ${node.x + 30}`} />
                </g>
              )}

              {index === 1 && (
                <g className="workspace-architecture-icon">
                  <circle cx={node.x + 23} cy="82" r="7" />

                  <circle
                    cx={node.x + 23}
                    cy="82"
                    r="2"
                    className="workspace-architecture-core"
                  />
                </g>
              )}

              {index === 2 && (
                <g className="workspace-architecture-icon">
                  <path
                    d={`M ${node.x + 15} 82 L ${node.x + 21} 88 L ${node.x + 32} 76`}
                  />
                </g>
              )}

              <text
                x={node.x + 23}
                y="113"
                textAnchor="middle"
                className="workspace-architecture-label"
              >
                {node.label}
              </text>
            </g>
          ))}
        </g>

        {/* Professional service delivery */}

        <g
          data-workspace-delivery=""
          transform="translate(372 416)"
          opacity="0"
        >
          <rect
            width="270"
            height="93"
            rx="10"
            className="workspace-panel workspace-panel--delivery"
          />

          <text x="19" y="26" className="workspace-label">
            delivery planning
          </text>

          <text x="19" y="50" className="workspace-panel-title">
            Implementation scope
          </text>

          <g data-delivery-status="" opacity="0">
            <circle
              cx="23"
              cy="72"
              r="3"
              className="workspace-status-indicator"
            />

            <text x="34" y="76" className="workspace-small-text">
              Ready for review
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}
