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
import { Timer555Behavior } from "../Timer555Behavior";

function computeAstable(r1, r2, c) {
  if (![r1, r2, c].every(Number.isFinite) || r1 + 2 * r2 === 0) return null;
  const tHigh = 0.693 * (r1 + r2) * c;
  const tLow = 0.693 * r2 * c;
  const period = tHigh + tLow;
  const frequency = 1 / period;
  const duty = (tHigh / period) * 100;
  return { tHigh, tLow, period, frequency, duty };
}

export function Timer555AstableCalculator() {
  const [r1, setR1] = useState("1000");
  const [r2, setR2] = useState("10000");
  const [c, setC] = useState("100");
  const [cUnit, setCUnit] = useState(1e-9); // nF

  const result = useMemo(
    () => computeAstable(Number(r1), Number(r2), Number(c) * cUnit),
    [r1, r2, c, cUnit]
  );

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact visual={<Timer555Behavior mode="astable" high={result?.tHigh} low={result?.tLow} />}>
        <CalculatorField
          label="R1"
          suffix="Ω"
          value={r1}
          onChange={(event) => setR1(event.target.value)}
        />
        <CalculatorField
          label="R2"
          suffix="Ω"
          value={r2}
          onChange={(event) => setR2(event.target.value)}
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
        {result ? (
          <CalculatorResults>
            <CalculatorResult label="Frequency" value={formatEngineering(result.frequency, "Hz")} />
            <CalculatorResult
              label="Duty cycle"
              value={Number(result.duty.toPrecision(3))}
              unit="%"
            />
            <CalculatorResult label="High time" value={formatEngineering(result.tHigh, "s")} />
            <CalculatorResult label="Low time" value={formatEngineering(result.tLow, "s")} />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter valid numbers to see the result.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>In this mode the 555 never stops. It charges the capacitor, discharges it and repeats, so you get a square wave without any input.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">t_high = 0.693 × (R1 + R2) × C</p>
          <p className="mono">t_low = 0.693 × R2 × C</p>
          <p className="mono">f = 1 / (t_high + t_low)</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>It charges through R1 and R2, and discharges through R2 only. So the high time is always longer than the low time.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>You can&rsquo;t get an exact 50% duty cycle from this circuit. Make R2 much bigger than R1 to get close to it.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">R1 = 1 kΩ, R2 = 10 kΩ, C = 100 nF</p>
              <p className="step">t_high = 0.693 × 11,000 × 1e-7 ≈ 0.76 ms</p>
              <p className="step">t_low = 0.693 × 10,000 × 1e-7 ≈ 0.69 ms</p>
              <p className="step">f = 1 / (0.76 ms + 0.69 ms) ≈ 690 Hz</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
