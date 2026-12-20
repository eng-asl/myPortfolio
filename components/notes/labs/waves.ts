export type Shape = "sine" | "half" | "triangle" | "square";

const { PI, SQRT2, sqrt } = Math;

/** Average and RMS are for a peak of 1, over one full cycle. */
export const WAVES: Record<Shape, { name: string; at: (phase: number) => number; mean: number; rms: number; ratio: string }> = {
  sine: { name: "Sine", at: Math.sin, mean: 0, rms: 1 / SQRT2, ratio: "√2" },
  half: { name: "Half-wave", at: (phase) => Math.max(0, Math.sin(phase)), mean: 1 / PI, rms: 0.5, ratio: "2" },
  triangle: { name: "Triangle", at: (phase) => (2 / PI) * Math.asin(Math.sin(phase)), mean: 0, rms: 1 / sqrt(3), ratio: "√3" },
  square: { name: "Square", at: (phase) => (Math.sin(phase) >= 0 ? 1 : -1), mean: 0, rms: 1, ratio: "1" }
};
