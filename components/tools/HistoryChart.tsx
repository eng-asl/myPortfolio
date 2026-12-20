"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";

export type HistoryPoint = { t: number; value: number };
export interface HistoryChartHandle {
  draw: (points: HistoryPoint[], target: number) => void;
}

type HistoryChartProps = { title: string; min: number; max: number; unit: string; label: string };

const WIDTH = 520;
const HEIGHT = 300;
const LEFT = 52;
const TOP = 14;
const BOTTOM = 34;
const SECONDS = 10;

/** The last ten seconds of one value. It is drawn directly, so React does not render on every frame. */
export const HistoryChart = forwardRef<HistoryChartHandle, HistoryChartProps>(function HistoryChart({ title, min, max, unit, label }, ref) {
  const line = useRef<SVGPolylineElement>(null);
  const goal = useRef<SVGLineElement>(null);
  const y = (value: number) => TOP + (1 - (Math.min(max, Math.max(min, value)) - min) / (max - min)) * (HEIGHT - TOP - BOTTOM);

  useImperativeHandle(ref, () => ({
    draw(points, target) {
      const last = points.at(-1)?.t ?? 0;
      const from = Math.max(0, last - SECONDS);
      line.current?.setAttribute("points", points.filter((point) => point.t >= from)
        .map((point) => `${(LEFT + ((point.t - from) / SECONDS) * (WIDTH - LEFT - 8)).toFixed(1)},${y(point.value).toFixed(1)}`).join(" "));
      goal.current?.setAttribute("y1", String(y(target)));
      goal.current?.setAttribute("y2", String(y(target)));
    }
  }));

  const marks = [min, (min + max) / 2, max];
  return (
    <figure className="history-chart">
      <figcaption>{title}</figcaption>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={label}>
        {marks.map((mark) => (
          <g key={mark}>
            <line x1={LEFT} x2={WIDTH - 8} y1={y(mark)} y2={y(mark)} className="history-grid" />
            <text x={LEFT - 8} y={y(mark) + 5} textAnchor="end">{mark}{unit}</text>
          </g>
        ))}
        <text x={WIDTH - 8} y={HEIGHT - 8} textAnchor="end">last {SECONDS} seconds</text>
        <line ref={goal} x1={LEFT} x2={WIDTH - 8} className="history-goal" />
        <polyline ref={line} className="history-line" />
      </svg>
    </figure>
  );
});
