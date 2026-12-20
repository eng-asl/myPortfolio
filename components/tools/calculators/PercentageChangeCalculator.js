"use client";

import { useMemo, useState } from "react";
import { PercentageChangeDiagram } from "../diagrams/PercentageChangeDiagram";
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

export function PercentageChangeCalculator() {
  const [oldValue, setOldValue] = useState("80");
  const [newValue, setNewValue] = useState("100");

  const change = useMemo(() => {
    const o = Number(oldValue);
    const n = Number(newValue);
    if (!Number.isFinite(o) || !Number.isFinite(n) || o === 0) return null;
    return ((n - o) / o) * 100;
  }, [oldValue, newValue]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact visual={<PercentageChangeDiagram oldValue={oldValue.trim() ? Number(oldValue) : NaN} newValue={newValue.trim() ? Number(newValue) : NaN} />}>
        <CalculatorField
          label="Old value"
          value={oldValue}
          onChange={(event) => setOldValue(event.target.value)}
        />
        <CalculatorField
          label="New value"
          value={newValue}
          onChange={(event) => setNewValue(event.target.value)}
        />
        {change !== null ? (
          <CalculatorResults>
            <CalculatorResult
              label="Change"
              value={`${change >= 0 ? "+" : ""}${Number(change.toPrecision(4))}`}
              unit="%"
            />
            <CalculatorResult
              label="Direction"
              value={change > 0 ? "Increase" : change < 0 ? "Decrease" : "No change"}
            />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter valid numbers; the old value can&rsquo;t be zero.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>Percentage change compares how much a value moved to where it started. From 80 to 100 and from 8,000 to 10,000 are both 25%.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">% change = (new − old) / old × 100</p>
          <p>A negative result means the value decreased.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>Subtract the old value from the new one, divide by the old value, then multiply by 100.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>Always divide by the old value, not the new one. A drop of 50% needs a rise of 100% to come back.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Old = 80, New = 100</p>
              <p className="step">(100 − 80) / 80 × 100</p>
              <p className="step">= 25% increase</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
