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
import { CubeVolumeDiagram } from "../diagrams/CubeVolumeDiagram";

export function CubeRootCalculator() {
  const [value, setValue] = useState("27");

  const result = useMemo(() => {
    const n = Number(value);
    if (!Number.isFinite(n)) return null;
    return Math.cbrt(n);
  }, [value]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact visual={result !== null ? (
          <CubeVolumeDiagram
            volume={Number(Number(value).toPrecision(6))}
            edge={Number(result.toPrecision(6))}
            caption="A cube's volume is its edge multiplied by itself three times"
          />
        ) : null}>
        <CalculatorField
          label="Value"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        {result !== null ? (
          <CalculatorResults>
            <CalculatorResult label="∛x" value={Number(result.toPrecision(6))} />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter a number.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>The cube root asks: which number, multiplied by itself three times, gives this one? You use it to go from a volume back to a side length.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">∛x = y, where y × y × y = x</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>3 × 3 × 3 = 27, so the cube root of 27 is 3. Negative numbers also work: the cube root of −8 is −2.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>Remember 1, 8, 27, 64 and 125. They are the cubes of 1 to 5.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">x = 27</p>
              <p className="step">3 × 3 × 3 = 27</p>
              <p className="step">∛27 = 3</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
