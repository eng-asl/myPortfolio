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

export function LogBase2Calculator() {
  const [value, setValue] = useState("1024");

  const result = useMemo(() => {
    const n = Number(value);
    if (!Number.isFinite(n) || n <= 0) return null;
    return Math.log2(n);
  }, [value]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel>
        <CalculatorField
          label="Value"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        {result !== null ? (
          <CalculatorResults>
            <CalculatorResult label="log₂(x)" value={Number(result.toPrecision(6))} />
            <CalculatorResult
              label={Number.isInteger(result) ? "Exact power of two" : "Nearest powers of two"}
              value={
                Number.isInteger(result)
                  ? `2^${result} = ${Number(value).toLocaleString()}`
                  : `2^${Math.floor(result)} = ${(2 ** Math.floor(result)).toLocaleString()} .. 2^${Math.ceil(result)} = ${(2 ** Math.ceil(result)).toLocaleString()}`
              }
            />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter a positive number.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>Log base 2 asks: how many times do I double 1 to reach this number?</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">log₂(x) = y, where 2^y = x</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>1, 2, 4, 8 is three doublings, so log₂(8) = 3. It also tells you how many bits you need to count that many values.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>For a 10-bit ADC with 1,024 levels, log₂(1024) = 10. Think in bits and it becomes easy.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">x = 1024</p>
              <p className="step">1 → 2 → 4 → 8 → … → 1024 (10 doublings)</p>
              <p className="step">log₂(1024) = 10</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
