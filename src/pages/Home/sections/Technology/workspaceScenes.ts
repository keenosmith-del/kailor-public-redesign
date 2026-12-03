export const WORKSPACE_DURATION = 20000;

export const WORKSPACE_RESPONSE = [
  "Let's map the current workflow.",
  "We'll identify dependencies,",
  "constraints and opportunities.",
] as const;

export interface PanelState {
  x: number;
  y: number;
  opacity: number;
}

interface PanelKeyframe extends PanelState {
  time: number;
}

export const workspaceTimeline = {
  chat: [
    { time: 0, x: 173, y: 124, opacity: 1 },
    { time: 3600, x: 173, y: 124, opacity: 1 },
    { time: 5200, x: 22, y: 124, opacity: 1 },
    { time: 17000, x: 22, y: 124, opacity: 1 },
    { time: 19000, x: 173, y: 124, opacity: 1 },
    { time: 20000, x: 173, y: 124, opacity: 1 },
  ],

  analysis: [
    { time: 0, x: 373, y: 100, opacity: 0 },
    { time: 3800, x: 373, y: 100, opacity: 0 },
    { time: 5400, x: 338, y: 100, opacity: 1 },
    { time: 8800, x: 338, y: 100, opacity: 1 },
    { time: 10400, x: 328, y: 52, opacity: 1 },
    { time: 17000, x: 328, y: 52, opacity: 1 },
    { time: 19000, x: 373, y: 100, opacity: 0 },
    { time: 20000, x: 373, y: 100, opacity: 0 },
  ],

  proposal: [
    { time: 0, x: 362, y: 290, opacity: 0 },
    { time: 8800, x: 362, y: 290, opacity: 0 },
    { time: 10400, x: 338, y: 274, opacity: 1 },
    { time: 13600, x: 338, y: 274, opacity: 1 },
    { time: 15200, x: 338, y: 248, opacity: 1 },
    { time: 17000, x: 338, y: 248, opacity: 1 },
    { time: 19000, x: 362, y: 290, opacity: 0 },
    { time: 20000, x: 362, y: 290, opacity: 0 },
  ],

  delivery: [
    { time: 0, x: 372, y: 416, opacity: 0 },
    { time: 13600, x: 372, y: 416, opacity: 0 },
    { time: 15200, x: 348, y: 392, opacity: 1 },
    { time: 17000, x: 348, y: 392, opacity: 1 },
    { time: 19000, x: 372, y: 416, opacity: 0 },
    { time: 20000, x: 372, y: 416, opacity: 0 },
  ],
} satisfies Record<string, readonly PanelKeyframe[]>;

export function clamp(value: number, minimum = 0, maximum = 1): number {
  return Math.max(minimum, Math.min(maximum, value));
}

export function smoothstep(value: number): number {
  const progress = clamp(value);

  return progress * progress * (3 - 2 * progress);
}

export function interpolatePanel(
  keyframes: readonly PanelKeyframe[],
  time: number,
): PanelState {
  const first = keyframes[0];
  const last = keyframes[keyframes.length - 1];

  if (time <= first.time) {
    return first;
  }

  if (time >= last.time) {
    return last;
  }

  for (let index = 1; index < keyframes.length; index++) {
    const previous = keyframes[index - 1];
    const next = keyframes[index];

    if (time <= next.time) {
      const progress = smoothstep(
        (time - previous.time) / (next.time - previous.time),
      );

      return {
        x: previous.x + (next.x - previous.x) * progress,

        y: previous.y + (next.y - previous.y) * progress,

        opacity:
          previous.opacity + (next.opacity - previous.opacity) * progress,
      };
    }
  }

  return last;
}

export function revealBetween(
  time: number,
  start: number,
  end: number,
): number {
  return smoothstep((time - start) / (end - start));
}
