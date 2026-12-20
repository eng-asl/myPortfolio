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

export function LowPassFilterCalculator() {
  const [r, setR] = useState("1600");
  const [c, setC] = useState("100");
  const [cUnit, setCUnit] = useState(1e-9); // nF

  const cutoff = useMemo(() => {
    const resistance = Number(r);
    const capacitance = Number(c) * cUnit;
    if (
      !Number.isFinite(resistance) ||
      !Number.isFinite(capacitance) ||
      resistance <= 0 ||
      capacitance <= 0
    ) {
      return null;
    }
    return 1 / (2 * Math.PI * resistance * capacitance);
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
            caption="The output is taken from C, so the fast signals go to ground."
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
        {cutoff !== null ? (
          <CalculatorResults>
            <CalculatorResult label="Cutoff frequency" value={formatEngineering(cutoff, "Hz")} />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter valid, positive numbers.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>A low-pass filter passes the slow signals and weakens the fast ones. You use it to clean a noisy sensor reading or to smooth a PWM signal.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">fc = 1 / (2π × R × C)</p>
          <p>Same formula as the high-pass filter. Only the output point changes.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>It is the same resistor and capacitor as the high-pass filter, but the output is taken from the capacitor. Fast signals go through the capacitor to ground.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>Output on the capacitor: low-pass. Output on the resistor: high-pass. The formula is the same for both.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">R = 1.6 kΩ, C = 100 nF</p>
              <p className="step">fc = 1 / (2π × 1,600 × 1e-7)</p>
              <p className="step">fc ≈ 995 Hz</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
