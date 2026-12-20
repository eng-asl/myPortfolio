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
  current: "Current",
  voltage: "Voltage",
  resistance: "Resistance"
};

const MODE_UNITS = {
  current: "A",
  voltage: "V",
  resistance: "Ω"
};

const INPUT_LABELS = {
  current: [
    { key: "a", label: "Voltage", suffix: "V" },
    { key: "b", label: "Resistance", suffix: "Ω" }
  ],
  voltage: [
    { key: "a", label: "Current", suffix: "A" },
    { key: "b", label: "Resistance", suffix: "Ω" }
  ],
  resistance: [
    { key: "a", label: "Voltage", suffix: "V" },
    { key: "b", label: "Current", suffix: "A" }
  ]
};

function computeOhmsLaw(mode, a, b) {
  const x = Number(a);
  const y = Number(b);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;

  if (mode === "current") {
    if (y === 0) return null;
    const current = x / y;
    return { value: current, power: x * current };
  }
  if (mode === "voltage") {
    const voltage = x * y;
    return { value: voltage, power: voltage * x };
  }
  if (mode === "resistance") {
    if (y === 0) return null;
    const resistance = x / y;
    return { value: resistance, power: x * y };
  }
  return null;
}

export function OhmsLawCalculator() {
  const [mode, setMode] = useState("current");
  const [a, setA] = useState("12");
  const [b, setB] = useState("4");

  const result = useMemo(() => computeOhmsLaw(mode, a, b), [mode, a, b]);
  const inputs = INPUT_LABELS[mode];

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact>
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
        {result ? (
          <CalculatorResults>
            <CalculatorResult
              label={MODE_LABELS[mode]}
              value={Number(result.value.toPrecision(4))}
              unit={MODE_UNITS[mode]}
            />
            <CalculatorResult label="Power" value={Number(result.power.toPrecision(4))} unit="W" />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter two valid numbers to see the result.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>Voltage is the push, current is the flow, and resistance is what slows the flow. If you know two of them, you can find the third.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">V = I × R</p>
          <p>
            V is voltage in volts, I is current in amps, R is resistance in ohms. Rearrange it however
            the problem needs: I = V ÷ R, or R = V ÷ I.
          </p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>More voltage gives more current. More resistance gives less current. So the current is the voltage divided by the resistance.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>Draw a triangle with V on top and I and R below. Cover the one you want and the other two show you the math.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Known: V = 12 V, R = 4 Ω</p>
              <p className="step">I = V ÷ R = 12 ÷ 4</p>
              <p className="step">I = 3 A</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
