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

const MODE_LABELS = {
  force: "Force",
  mass: "Mass",
  acceleration: "Acceleration"
};

const MODE_UNITS = {
  force: "N",
  mass: "kg",
  acceleration: "m/s²"
};

const INPUT_LABELS = {
  force: [
    { key: "a", label: "Mass", suffix: "kg" },
    { key: "b", label: "Acceleration", suffix: "m/s²" }
  ],
  mass: [
    { key: "a", label: "Force", suffix: "N" },
    { key: "b", label: "Acceleration", suffix: "m/s²" }
  ],
  acceleration: [
    { key: "a", label: "Force", suffix: "N" },
    { key: "b", label: "Mass", suffix: "kg" }
  ]
};

function compute(mode, a, b) {
  const x = Number(a);
  const y = Number(b);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  if (mode === "force") return x * y;
  if (mode === "mass") return y === 0 ? null : x / y;
  if (mode === "acceleration") return y === 0 ? null : x / y;
  return null;
}

export function ForceMassAccelerationCalculator() {
  const [mode, setMode] = useState("force");
  const [a, setA] = useState("10");
  const [b, setB] = useState("5");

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
          <p>Newton&rsquo;s second law connects three things: how hard you push, how heavy the object is, and how fast it accelerates.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">F = m × a</p>
          <p>F is force in newtons, m is mass in kilograms, a in m/s².</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>Double the force and the acceleration doubles. Double the mass with the same force and the acceleration is cut in half.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>Use kg, m/s² and newtons. When you choose a robot motor, this is the force it must give before you add friction.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">m = 10 kg, a = 5 m/s²</p>
              <p className="step">F = 10 × 5</p>
              <p className="step">F = 50 N</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
