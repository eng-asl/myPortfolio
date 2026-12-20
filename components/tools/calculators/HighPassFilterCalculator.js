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

export function HighPassFilterCalculator() {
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
            first="capacitor"
            firstLabel="C"
            second="resistor"
            secondLabel="R"
            caption="The capacitor blocks the slow signals. The output is taken from R."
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
          <p>A high-pass filter passes the fast signals and weakens the slow ones. You use it to remove the DC offset or the low hum from a signal.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">fc = 1 / (2π × R × C)</p>
          <p>fc is the cutoff frequency in Hz, R in ohms, C in farads.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>The output is taken from the resistor. At low frequency the capacitor blocks the signal before it reaches the resistor. At high frequency it lets it pass.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>At the cutoff the output is about 70.7% of the input (−3 dB). The change is gradual, so don&rsquo;t put the cutoff exactly on the signal you want to keep.</p>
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
