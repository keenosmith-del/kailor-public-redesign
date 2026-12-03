import { useEffect, useRef } from "react";

import { industryScenes, createRoutePath } from "./industryScenes";

const SCENE_DURATION = 6000;
const MORPH_DURATION = 1400;
const SCENE_COUNT = industryScenes.length;
const CYCLE_DURATION = SCENE_DURATION * SCENE_COUNT;

function smoothstep(value: number): number {
  return value * value * (3 - 2 * value);
}

export default function useIndustryAnimation() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const paths = Array.from(
      root.querySelectorAll<SVGPathElement>("[data-industry-route]"),
    );

    const particles = Array.from(
      root.querySelectorAll<SVGCircleElement>("[data-industry-particle]"),
    );

    const startNodes = Array.from(
      root.querySelectorAll<SVGCircleElement>("[data-industry-start]"),
    );

    const endNodes = Array.from(
      root.querySelectorAll<SVGCircleElement>("[data-industry-end]"),
    );

    const copies = Array.from(
      root.querySelectorAll<HTMLElement>("[data-industry-copy]"),
    );

    const labels = Array.from(
      root.querySelectorAll<HTMLElement>("[data-industry-labels]"),
    );

    const progressFills = Array.from(
      root.querySelectorAll<HTMLElement>("[data-industry-progress]"),
    );

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const pathLengths = paths.map(() => 0);

    let frameId = 0;
    let elapsed = 0;
    let previousTime: number | null = null;

    let previousScene = -1;
    let wasMorphing = false;

    function render(time: number) {
      const cycleTime = time % CYCLE_DURATION;

      const sceneIndex = Math.floor(cycleTime / SCENE_DURATION);

      const nextSceneIndex = (sceneIndex + 1) % SCENE_COUNT;

      const localTime = cycleTime % SCENE_DURATION;

      const morphStart = SCENE_DURATION - MORPH_DURATION;

      const rawMorph = Math.max(
        0,
        Math.min(1, (localTime - morphStart) / MORPH_DURATION),
      );

      const morph = smoothstep(rawMorph);

      const currentScene = industryScenes[sceneIndex];
      const nextScene = industryScenes[nextSceneIndex];

      const isMorphing = morph > 0;

      const updateGeometry =
        previousScene !== sceneIndex || isMorphing || wasMorphing;

      /* Interpolate the shared geometric routes */

      if (updateGeometry) {
        paths.forEach((path, index) => {
          const current = currentScene.routes[index];
          const next = nextScene.routes[index];

          const points = current.map(
            (value, pointIndex) => value + (next[pointIndex] - value) * morph,
          );

          path.setAttribute("d", createRoutePath(points));

          startNodes[index].setAttribute("cx", String(points[0]));

          startNodes[index].setAttribute("cy", String(points[1]));

          endNodes[index].setAttribute("cx", String(points[12]));

          endNodes[index].setAttribute("cy", String(points[13]));

          pathLengths[index] = path.getTotalLength();
        });
      }

      /* Continuous data transmission */

      paths.forEach((path, index) => {
        const travelDuration = 3400 + index * 220;

        const phase = (time / travelDuration + index * 0.193) % 1;

        const point = path.getPointAtLength(pathLengths[index] * phase);

        const particleOpacity = Math.min(1, phase / 0.08, (1 - phase) / 0.08);

        particles[index].setAttribute("cx", String(point.x));

        particles[index].setAttribute("cy", String(point.y));

        particles[index].setAttribute("opacity", String(particleOpacity));
      });

      /* Coordinated typography transitions */

      const outgoingOpacity = Math.max(0, 1 - morph * 2);

      const incomingOpacity = Math.max(0, morph * 2 - 1);

      copies.forEach((copy, index) => {
        let opacity = 0;

        if (index === sceneIndex) {
          opacity = outgoingOpacity;
        } else if (index === nextSceneIndex) {
          opacity = incomingOpacity;
        }

        copy.style.opacity = String(opacity);
      });

      labels.forEach((label, index) => {
        let opacity = 0;

        if (index === sceneIndex) {
          opacity = outgoingOpacity;
        } else if (index === nextSceneIndex) {
          opacity = incomingOpacity;
        }

        label.style.opacity = String(opacity);
      });

      /* Synchronised progress indicator */

      progressFills.forEach((fill, index) => {
        let progress = 0;

        if (index < sceneIndex) {
          progress = 1;
        } else if (index === sceneIndex) {
          progress = localTime / SCENE_DURATION;
        }

        fill.style.transform = `scaleX(${progress})`;
      });

      previousScene = sceneIndex;
      wasMorphing = isMorphing;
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
      previousScene = -1;
      wasMorphing = false;

      if (motionPreference.matches) {
        return;
      }

      elapsed = 0;

      render(elapsed);

      frameId = window.requestAnimationFrame(animate);
    }

    syncMotionPreference();

    motionPreference.addEventListener("change", syncMotionPreference);

    return () => {
      window.cancelAnimationFrame(frameId);

      motionPreference.removeEventListener("change", syncMotionPreference);
    };
  }, []);

  return rootRef;
}
