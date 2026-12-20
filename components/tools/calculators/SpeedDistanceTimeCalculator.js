"use client";

import { useMemo, useState } from "react";
import {
  CalculatorField,
  CalculatorLearning,
  CalculatorPanel,
  CalculatorResult,
  CalculatorResults,
  CalculatorSelect,
  LearningDisclosure,
  ToolSection,
  WorkedExample
} from "../CalculatorUI";

const MODE_LABELS = { speed: "Speed", distance: "Distance", time: "Time" };
const MODE_UNITS = { speed: "m/s", distance: "m", time: "s" };
const INPUT_LABELS = {
  speed: [
    { key: "a", label: "Distance", suffix: "m" },
    { key: "b", label: "Time", suffix: "s" }
  ],
  distance: [
    { key: "a", label: "Speed", suffix: "m/s" },
    { key: "b", label: "Time", suffix: "s" }
  ],
  time: [
    { key: "a", label: "Distance", suffix: "m" },
    { key: "b", label: "Speed", suffix: "m/s" }
  ]
};

function compute(mode, a, b) {
  const x = Number(a);
  const y = Number(b);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  if (mode === "speed") return y === 0 ? null : x / y;
  if (mode === "distance") return x * y;
  if (mode === "time") return y === 0 ? null : x / y;
  return null;
}

export function SpeedDistanceTimeCalculator() {
  const [mode, setMode] = useState("speed");
  const [a, setA] = useState("100");
  const [b, setB] = useState("10");

  const result = useMemo(() => compute(mode, a, b), [mode, a, b]);
  const inputs = INPUT_LABELS[mode];

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel>
        <CalculatorSelect
          label="Solve for"
          value={mode}
          onChange={(event) => setMode(event.target.value)}
        >
          {Object.entries(MODE_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </CalculatorSelect>
        <CalculatorField
          label={inputs[0].label}
          suffix={inputs[0].suffix}
          value={a}
          onChange={(event) => setA(event.target.value)}
        />
        <CalculatorField
          label={inputs[1].label}
          suffix={inputs[1].suffix}
          value={b}
          onChange={(event) => setB(event.target.value)}
        />
        {result !== null ? (
          <CalculatorResults>
            <CalculatorResult
              label={MODE_LABELS[mode]}
              value={Number(result.toPrecision(4))}
              unit={MODE_UNITS[mode]}
            />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter two valid numbers to see the result.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>Speed is how much distance you cover in a unit of time. If you know two of the three, you can find the third.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">speed = distance / time</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>100 metres in 10 seconds is 10 metres every second. For the distance, multiply speed by time. For the time, divide distance by speed.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>Keep the units together. If the speed is in km/h, the time must be in hours.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Distance = 100 m, Time = 10 s</p>
              <p className="step">Speed = 100 ÷ 10</p>
              <p className="step">Speed = 10 m/s</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
