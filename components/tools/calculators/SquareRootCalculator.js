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
import { SquareAreaDiagram } from "../diagrams/SquareAreaDiagram";

export function SquareRootCalculator() {
  const [value, setValue] = useState("144");

  const result = useMemo(() => {
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0) return null;
    return Math.sqrt(n);
  }, [value]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact visual={result !== null ? (
          <SquareAreaDiagram
            area={Number(Number(value).toPrecision(6))}
            side={Number(result.toPrecision(6))}
            caption="A square's area is its side multiplied by itself"
          />
        ) : null}>
        <CalculatorField
          label="Value"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        {result !== null ? (
          <CalculatorResults>
            <CalculatorResult label="√x" value={Number(result.toPrecision(6))} />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter a number that&rsquo;s zero or positive.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>The square root asks: which number, multiplied by itself, gives this one? You use it to go from an area back to a side length.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">√x = y, where y × y = x</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>12 × 12 = 144, so the square root of 144 is 12. Most numbers don&rsquo;t give a clean answer, so the result is rounded.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>To check the answer, multiply it by itself. You should get your number back.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">x = 144</p>
              <p className="step">12 × 12 = 144</p>
              <p className="step">√144 = 12</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
