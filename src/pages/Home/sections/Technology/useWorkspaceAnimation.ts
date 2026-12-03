import { useEffect, useRef } from "react";

import {
  WORKSPACE_DURATION,
  WORKSPACE_RESPONSE,
  workspaceTimeline,
  interpolatePanel,
  revealBetween,
  clamp,
} from "./workspaceScenes";

import type { PanelState } from "./workspaceScenes";

export default function useWorkspaceAnimation() {
  const visualisationRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = visualisationRef.current;

    if (!root) {
      return;
    }

    const chat = root.querySelector<SVGGElement>("[data-workspace-chat]");

    const analysis = root.querySelector<SVGGElement>(
      "[data-workspace-analysis]",
    );

    const proposal = root.querySelector<SVGGElement>(
      "[data-workspace-proposal]",
    );

    const delivery = root.querySelector<SVGGElement>(
      "[data-workspace-delivery]",
    );

    const response = root.querySelector<SVGGElement>(
      "[data-workspace-response]",
    );

    const responseLines = Array.from(
      root.querySelectorAll<SVGTextElement>("[data-response-line]"),
    );

    const analysisRows = Array.from(
      root.querySelectorAll<SVGGElement>("[data-analysis-row]"),
    );

    const architectureNodes = Array.from(
      root.querySelectorAll<SVGGElement>("[data-architecture-node]"),
    );

    const architectureLinks = Array.from(
      root.querySelectorAll<SVGPathElement>("[data-architecture-link]"),
    );

    const connectionGroups = Array.from(
      root.querySelectorAll<SVGGElement>("[data-workspace-connection]"),
    );

    const deliveryStatus = root.querySelector<SVGGElement>(
      "[data-delivery-status]",
    );

    if (
      !chat ||
      !analysis ||
      !proposal ||
      !delivery ||
      !response ||
      !deliveryStatus
    ) {
      return;
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let frameId = 0;
    let elapsed = 0;
    let previousTime: number | null = null;

    function applyPanel(element: SVGGElement, state: PanelState) {
      element.setAttribute("transform", `translate(${state.x} ${state.y})`);

      element.setAttribute("opacity", String(state.opacity));
    }

    function updateConnection(
      group: SVGGElement,
      origin: PanelState,
      destination: PanelState,
      destinationHeight: number,
      time: number,
      index: number,
    ) {
      const startX = origin.x + 254;
      const startY = origin.y + 136;

      const endX = destination.x;
      const endY = destination.y + destinationHeight / 2;

      const distance = Math.max(12, (endX - startX) * 0.5);

      const path = [
        `M ${startX} ${startY}`,
        `C ${startX + distance} ${startY}`,
        `${endX - distance} ${endY}`,
        `${endX} ${endY}`,
      ].join(" ");

      const track = group.querySelector("[data-connection-track]");

      const signal = group.querySelector("[data-connection-signal]");

      track?.setAttribute("d", path);
      signal?.setAttribute("d", path);

      const visibility = destination.opacity * clamp((endX - startX) / 35);

      group.setAttribute("opacity", String(visibility));

      const phase = ((time / 2400 + index * 0.33) % 1) * 100;

      signal?.setAttribute("stroke-dashoffset", String(100 - phase));
    }

    function render(time: number) {
      const localTime = time % WORKSPACE_DURATION;

      const chatState = interpolatePanel(workspaceTimeline.chat, localTime);

      const analysisState = interpolatePanel(
        workspaceTimeline.analysis,
        localTime,
      );

      const proposalState = interpolatePanel(
        workspaceTimeline.proposal,
        localTime,
      );

      const deliveryState = interpolatePanel(
        workspaceTimeline.delivery,
        localTime,
      );

      /* Coordinated interface movement */

      applyPanel(chat!, chatState);
      applyPanel(analysis!, analysisState);
      applyPanel(proposal!, proposalState);
      applyPanel(delivery!, deliveryState);

      /* Genuine conversation streaming */

      let remainingCharacters = Math.max(0, Math.floor((localTime - 650) / 34));

      responseLines.forEach((line, index) => {
        const text = WORKSPACE_RESPONSE[index];

        const visibleCount = Math.min(text.length, remainingCharacters);

        const visibleText = text.slice(0, visibleCount);

        if (line.textContent !== visibleText) {
          line.textContent = visibleText;
        }

        remainingCharacters = Math.max(0, remainingCharacters - text.length);
      });

      response!.setAttribute(
        "opacity",
        String(
          revealBetween(localTime, 450, 650) *
            (1 - revealBetween(localTime, 18000, 19400)),
        ),
      );

      /* Progressive technical analysis */

      analysisRows.forEach((row, index) => {
        const start = 5100 + index * 480;

        const progress = revealBetween(localTime, start, start + 650);

        row.setAttribute("opacity", String(progress));
      });

      /* Construct the solution architecture */

      architectureNodes.forEach((node, index) => {
        const start = 10200 + index * 560;

        const progress = revealBetween(localTime, start, start + 650);

        node.setAttribute("opacity", String(progress));
      });

      architectureLinks.forEach((link, index) => {
        const start = 10700 + index * 560;

        const progress = revealBetween(localTime, start, start + 700);

        link.setAttribute("stroke-dashoffset", String(100 * (1 - progress)));

        link.setAttribute("opacity", String(progress));
      });

      /* Maintain live connections between moving panels */

      const destinations = [
        { state: analysisState, height: 180 },
        { state: proposalState, height: 128 },
        { state: deliveryState, height: 93 },
      ];

      connectionGroups.forEach((group, index) => {
        const destination = destinations[index];

        updateConnection(
          group,
          chatState,
          destination.state,
          destination.height,
          localTime,
          index,
        );
      });

      /* Final delivery state */

      deliveryStatus!.setAttribute(
        "opacity",
        String(revealBetween(localTime, 15300, 16300)),
      );
    }

    function animate(timestamp: number) {
      if (previousTime === null) {
        previousTime = timestamp;
      }

      const delta = Math.min(timestamp - previousTime, 64);

      elapsed += delta;
      previousTime = timestamp;

      render(elapsed);

      frameId = window.requestAnimationFrame(animate);
    }

    function syncMotionPreference() {
      window.cancelAnimationFrame(frameId);

      previousTime = null;
      elapsed = 0;

      if (motionPreference.matches) {
        // Present the completed composition without motion.
        render(16600);
        return;
      }

      render(0);

      frameId = window.requestAnimationFrame(animate);
    }

    syncMotionPreference();

    motionPreference.addEventListener("change", syncMotionPreference);

    return () => {
      window.cancelAnimationFrame(frameId);

      motionPreference.removeEventListener("change", syncMotionPreference);
    };
  }, []);

  return visualisationRef;
}
