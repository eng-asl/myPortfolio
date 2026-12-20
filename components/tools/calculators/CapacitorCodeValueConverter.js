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
import { formatEngineering } from "@/lib/units";

function decodeCapacitor(code) {
  const digits = code.trim();
  if (!/^\d{3}$/.test(digits)) return null;
  const significant = Number(digits.slice(0, 2));
  const multiplierDigit = Number(digits[2]);
  const multiplier =
    multiplierDigit === 8 ? 0.01 : multiplierDigit === 9 ? 0.1 : 10 ** multiplierDigit;
  const picofarads = significant * multiplier;
  return picofarads * 1e-12; // farads
}

export function CapacitorCodeValueConverter() {
  const [code, setCode] = useState("104");

  const farads = useMemo(() => decodeCapacitor(code), [code]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel>
        <CalculatorField
          label="Capacitor code"
          inputMode="numeric"
          value={code}
          onChange={(event) => setCode(event.target.value)}
        />
        {farads !== null ? (
          <CalculatorResults>
            <CalculatorResult label="Value" value={formatEngineering(farads, "F")} />
            <CalculatorResult
              label="In picofarads"
              value={Number((farads * 1e12).toPrecision(6))}
              unit="pF"
            />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter a 3-digit capacitor code, like 104.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>Small ceramic capacitors have no space for the full value, so you find three digits printed on them.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">C (pF) = (D1D2) × 10^D3</p>
          <p>Where D1D2 is the two-digit significant number and D3 is the multiplier digit.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>The first two digits are the number. The third digit is how many zeros to add. The result is always in pF.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>104 means 10 and four zeros: 100,000 pF, which is 100 nF. This is the one you find beside almost every IC.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Code: 104</p>
              <p className="step">Significant digits: 10</p>
              <p className="step">Multiplier: 10⁴</p>
              <p className="step">10 × 10,000 = 100,000 pF = 100 nF = 0.1 µF</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
