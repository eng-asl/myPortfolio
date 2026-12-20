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

export function CapacitanceConversion() {
  const [value, setValue] = useState("100");
  const [unit, setUnit] = useState(1e-9); // nF

  const farads = useMemo(() => {
    const n = Number(value);
    return Number.isFinite(n) ? n * unit : null;
  }, [value, unit]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel>
        <CalculatorField
          label="Value"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <CalculatorSelect
          label="Unit"
          value={unit}
          onChange={(event) => setUnit(Number(event.target.value))}
        >
          {CAPACITANCE_UNITS.map((u) => (
            <option key={u.label} value={u.factor}>
              {u.label}
            </option>
          ))}
        </CalculatorSelect>
        {farads !== null ? (
          <CalculatorResults>
            {CAPACITANCE_UNITS.map((u) => (
              <CalculatorResult
                key={u.label}
                label={u.label}
                value={Number((farads / u.factor).toPrecision(6))}
              />
            ))}
          </CalculatorResults>
        ) : (
          <p className="muted">Enter a valid number.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>A farad is very big. Real capacitors are in µF, nF or pF, so you will convert between them all the time.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">F = value × unit_factor</p>
          <p>Where unit_factor is 10⁻³ for mF, 10⁻⁶ for µF, 10⁻⁹ for nF, 10⁻¹² for pF.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>The tool changes your value to farads first, then to the other units.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>Each step from m to µ to n to p is 1,000 times smaller. So 0.1 µF = 100 nF = 100,000 pF.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">100 nF</p>
              <p className="step">100 × 10⁻⁹ = 1 × 10⁻⁷ F</p>
              <p className="step">= 0.1 µF = 100,000 pF</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
