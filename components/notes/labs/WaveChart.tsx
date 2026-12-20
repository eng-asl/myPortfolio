import styles from "./NoteLab.module.css";

type WaveChartProps = {
  /** Value at a phase in radians. */
  at: (phase: number) => number;
  cycles: 1 | 2;
  peak: number;
  unit: string;
  /** True when the curve never goes below zero. */
  positive?: boolean;
  lines: { name: string; value: number; tone: "mean" | "rms" }[];
  label: string;
};

const W = 760;
const H = 400;
const LEFT = 106;
const RIGHT = 128;
const TOP = 26;
const BOTTOM = 38;
const STEPS = 480;
const short = (value: number) => String(Number(value.toPrecision(3))).replace("-", "−");

/** One curve with its area filled: gold above zero, blue below. */
export function WaveChart({ at, cycles, peak, unit, positive, lines, label }: WaveChartProps) {
  const top = peak || 1;
  const bottom = positive ? 0 : -top;
  const end = cycles * 2 * Math.PI;
  const x = (phase: number) => LEFT + (phase / end) * (W - LEFT - RIGHT);
  const y = (value: number) => TOP + ((top - value) / (top - bottom)) * (H - TOP - BOTTOM);
  const points = Array.from({ length: STEPS + 1 }, (_, i) => {
    const phase = (i / STEPS) * end;
    return { phase, value: at(phase) };
  });
  const path = (clip: (value: number) => number) => points.map((p) => `${x(p.phase).toFixed(1)},${y(clip(p.value)).toFixed(1)}`).join(" ");
  const area = (clip: (value: number) => number) => `${x(0)},${y(0)} ${path(clip)} ${x(end)},${y(0)}`;
  const marks = positive ? [top, 0] : [top, 0, -top];
  const turns = Array.from({ length: cycles * 2 + 1 }, (_, i) => i);

  return (
    <svg className={styles.chart} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {marks.map((mark) => (
        <g key={mark}>
          <line x1={LEFT} x2={W - RIGHT} y1={y(mark)} y2={y(mark)} className={mark ? styles.grid : styles.axis} />
          <text x={LEFT - 10} y={y(mark) + 6} textAnchor="end">{short(mark)} {unit}</text>
        </g>
      ))}
      {turns.map((turn) => (
        <text key={turn} x={x(turn * Math.PI)} y={H - 10} textAnchor="middle">{turn === 0 ? "0" : turn === 1 ? "π" : `${turn}π`}</text>
      ))}
      <polygon points={area((value) => Math.max(0, value))} className={styles.above} />
      <polygon points={area((value) => Math.min(0, value))} className={styles.below} />
      <polyline points={path((value) => value)} className={styles.curve} />
      {lines.map((line) => (
        <g key={line.name} data-tone={line.tone} className={styles.level}>
          <line x1={LEFT} x2={W - RIGHT} y1={y(line.value)} y2={y(line.value)} />
          <text x={W - RIGHT + 10} y={y(line.value)}>
            <tspan x={W - RIGHT + 10} dy="-0.15em">{line.name}</tspan>
            <tspan x={W - RIGHT + 10} dy="1.1em">{short(line.value)} {unit}</tspan>
          </text>
        </g>
      ))}
    </svg>
  );
}
