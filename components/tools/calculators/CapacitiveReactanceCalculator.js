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

export function CapacitiveReactanceCalculator() {
  const [f, setF] = useState("1000");
  const [c, setC] = useState("100");
  const [cUnit, setCUnit] = useState(1e-9); // nF

  const reactance = useMemo(() => {
    const frequency = Number(f);
    const capacitance = Number(c) * cUnit;
    if (
      !Number.isFinite(frequency) ||
      !Number.isFinite(capacitance) ||
      frequency <= 0 ||
      capacitance <= 0
    ) {
      return null;
    }
    return 1 / (2 * Math.PI * frequency * capacitance);
  }, [f, c, cUnit]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact>
        <CalculatorField
          label="Frequency"
          suffix="Hz"
          value={f}
          onChange={(event) => setF(event.target.value)}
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
        {reactance !== null ? (
          <CalculatorResults>
            <CalculatorResult label="Reactance" value={formatEngineering(reactance, "Ω")} />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter valid numbers to see the result.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>A capacitor blocks DC and lets AC pass, but not for free. The opposition it gives to AC is called reactance, and it depends on the frequency.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">Xc = 1 / (2π × f × C)</p>
          <p>Xc is reactance in ohms, f is frequency in hertz, C is capacitance in farads.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>At low frequency the capacitor has time to charge and push back, so the reactance is high. At high frequency it has no time, so more current passes.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>Frequency and capacitance are both under the line. If one of them goes up, the reactance goes down.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">f = 1 kHz, C = 100 nF</p>
              <p className="step">Xc = 1 / (2π × 1,000 × 1e-7)</p>
              <p className="step">Xc ≈ 1,592 Ω</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
