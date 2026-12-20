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
import { CAPACITANCE_UNITS, formatEngineering } from "@/lib/units";
import { SeriesRCDiagram } from "../diagrams/SeriesRCDiagram";

export function RcTimeConstantCalculator() {
  const [r, setR] = useState("10000");
  const [c, setC] = useState("100");
  const [cUnit, setCUnit] = useState(1e-6); // µF

  const tau = useMemo(() => {
    const resistance = Number(r);
    const capacitance = Number(c) * cUnit;
    if (!Number.isFinite(resistance) || !Number.isFinite(capacitance)) {
      return null;
    }
    return resistance * capacitance;
  }, [r, c, cUnit]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel
        compact
        visual={(
          <SeriesRCDiagram
            first="resistor"
            firstLabel="R"
            second="capacitor"
            secondLabel="C"
            caption="R charges C. Vout is the voltage on the capacitor."
          />
        )}
      >
        <CalculatorField
          label="Resistance"
          suffix="Ω"
          value={r}
          onChange={(event) => setR(event.target.value)}
        />
        <CalculatorField
          label="Capacitance"
          value={c}
          onChange={(event) => setC(event.target.value)}
        />
        <CalculatorSelect
          label="Capacitance unit"
          value={cUnit}
          onChange={(event) => setCUnit(Number(event.target.value))}
        >
          {CAPACITANCE_UNITS.map((unit) => (
            <option key={unit.label} value={unit.factor}>
              {unit.label}
            </option>
          ))}
        </CalculatorSelect>
        {tau !== null ? (
          <CalculatorResults>
            <CalculatorResult label="Time constant (τ)" value={formatEngineering(tau, "s")} />
            <CalculatorResult label="Fully charged (5τ)" value={formatEngineering(tau * 5, "s")} />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter valid numbers to see the result.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>A capacitor doesn&rsquo;t charge at once. It fills like a bucket, and the resistor is the tap. The time constant τ tells you how fast.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">τ = R × C</p>
          <p>τ is in seconds when R is in ohms and C is in farads.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>A bigger resistor slows the flow and a bigger capacitor needs more charge, so both make it slower. After one τ it reaches about 63%.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>After 5τ you can treat it as full. With R in kΩ and C in µF, the answer comes out in ms.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">R = 10 kΩ, C = 100 µF</p>
              <p className="step">τ = 10,000 × 0.0001</p>
              <p className="step">τ = 1 second</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
