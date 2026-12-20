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
import { formatEngineering } from "@/lib/units";
import { CycleTimelineDiagram } from "../diagrams/CycleTimelineDiagram";

export function FrequencyToPeriodCalculator() {
  const [mode, setMode] = useState("frequency");
  const [value, setValue] = useState("50");

  const result = useMemo(() => {
    const n = Number(value);
    if (!Number.isFinite(n) || n === 0) return null;
    return 1 / n;
  }, [value]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact visual={<CycleTimelineDiagram period={mode === "frequency" ? result : Number(value)} caption="Repeats happen back to back, each one lasting one period" />}>
        <CalculatorSelect
          label="I have"
          value={mode}
          onChange={(event) => setMode(event.target.value)}
        >
          <option value="frequency">Frequency (Hz)</option>
          <option value="period">Period (s)</option>
        </CalculatorSelect>
        <CalculatorField
          label={mode === "frequency" ? "Frequency" : "Period"}
          suffix={mode === "frequency" ? "Hz" : "s"}
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        {result !== null ? (
          <CalculatorResults>
            <CalculatorResult
              label={mode === "frequency" ? "Period" : "Frequency"}
              value={formatEngineering(result, mode === "frequency" ? "s" : "Hz")}
            />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter a non-zero number.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>Frequency is how many times something repeats in one second. Period is how long one repeat takes.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">T = 1 / f</p>
          <p className="mono">f = 1 / T</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>If it repeats 50 times a second, one repeat takes 1/50 of a second, which is 20 ms. The same division takes you back.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>1 kHz is 1 ms and 1 MHz is 1 µs. These two are enough to check most answers.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">f = 50 Hz (mains power)</p>
              <p className="step">T = 1 ÷ 50</p>
              <p className="step">T = 0.02 s = 20 ms</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
