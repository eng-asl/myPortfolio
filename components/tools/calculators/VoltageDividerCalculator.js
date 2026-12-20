"use client";

import { useMemo, useState } from "react";
import {
  CalculatorField,
  CalculatorLearning,
  CalculatorPanel,
  CalculatorResult,
  CalculatorResults,
  LearningDisclosure,
  ToolSection,
  WorkedExample
} from "../CalculatorUI";
import { VoltageDividerDiagram } from "../diagrams/VoltageDividerDiagram";

function computeDivider(vin, r1, r2) {
  const v = Number(vin);
  const a = Number(r1);
  const b = Number(r2);
  if (![v, a, b].every(Number.isFinite) || a + b === 0) return null;
  const vout = v * (b / (a + b));
  const current = v / (a + b);
  return { vout, current };
}

export function VoltageDividerCalculator() {
  const [vin, setVin] = useState("9");
  const [r1, setR1] = useState("1000");
  const [r2, setR2] = useState("2000");

  const result = useMemo(() => computeDivider(vin, r1, r2), [vin, r1, r2]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact visual={<VoltageDividerDiagram />}>
        <CalculatorField
          label="Input voltage"
          suffix="V"
          value={vin}
          onChange={(event) => setVin(event.target.value)}
        />
        <CalculatorField
          label="R1 (top resistor)"
          suffix="Ω"
          value={r1}
          onChange={(event) => setR1(event.target.value)}
        />
        <CalculatorField
          label="R2 (bottom resistor)"
          suffix="Ω"
          value={r2}
          onChange={(event) => setR2(event.target.value)}
        />
        {result ? (
          <CalculatorResults>
            <CalculatorResult
              label="Output voltage"
              value={Number(result.vout.toPrecision(4))}
              unit="V"
            />
            <CalculatorResult
              label="Current"
              value={Number((result.current * 1000).toPrecision(4))}
              unit="mA"
            />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter valid numbers to see the result.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>Two resistors in series share the voltage between them. The point in the middle gives you a smaller voltage. This is how you read a 5 V signal on a 3.3 V pin.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">Vout = Vin × R2 / (R1 + R2)</p>
          <p>Vout is measured across R2, the resistor connected to ground.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>The same current passes through both, so the bigger resistor takes the bigger share. The output is the share of R2.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>The result is without a load. If what you connect is close to R2 in value, the voltage will drop, so never use a divider to power something.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Vin = 9 V, R1 = 1,000 Ω, R2 = 2,000 Ω</p>
              <p className="step">Vout = 9 × 2000 / (1000 + 2000)</p>
              <p className="step">Vout = 9 × 0.667 = 6 V</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
