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

export function BatteryLifeCalculator() {
  const [capacity, setCapacity] = useState("2000");
  const [load, setLoad] = useState("120");
  const [efficiency, setEfficiency] = useState("85");

  const hours = useMemo(() => {
    const cap = Number(capacity);
    const current = Number(load);
    const eff = Number(efficiency);
    if (
      !Number.isFinite(cap) ||
      !Number.isFinite(current) ||
      !Number.isFinite(eff) ||
      current <= 0
    ) {
      return null;
    }
    return (cap * (eff / 100)) / current;
  }, [capacity, load, efficiency]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact>
        <CalculatorField
          label="Battery capacity"
          suffix="mAh"
          value={capacity}
          onChange={(event) => setCapacity(event.target.value)}
        />
        <CalculatorField
          label="Average load current"
          suffix="mA"
          value={load}
          onChange={(event) => setLoad(event.target.value)}
        />
        <CalculatorField
          label="Efficiency"
          suffix="%"
          value={efficiency}
          onChange={(event) => setEfficiency(event.target.value)}
        />
        {hours !== null ? (
          <CalculatorResults>
            <CalculatorResult
              label="Estimated life"
              value={Number(hours.toPrecision(4))}
              unit="hours"
            />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter valid numbers; load current must be greater than zero.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>The capacity on the battery is measured in good lab conditions. Your circuit will not get all of it, because the regulator and the battery itself waste some.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">Life (h) = Capacity (mAh) × Efficiency / Load (mA)</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>Divide the capacity by the current your circuit draws to get the hours. Then multiply by the efficiency to get a number closer to reality.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>Start with 80 to 85% efficiency. If you can measure the real current with a meter, use that instead of the datasheet number.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Capacity = 2,000 mAh, Load = 120 mA, Efficiency = 85%</p>
              <p className="step">Life = 2,000 × 0.85 / 120</p>
              <p className="step">Life ≈ 14.2 hours</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
