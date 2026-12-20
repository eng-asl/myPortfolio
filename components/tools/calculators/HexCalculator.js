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
import { parseInBase } from "@/lib/numberSystems";

const OPERATIONS = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "×": (a, b) => a * b,
  "÷": (a, b) => (b === 0 ? null : Math.trunc(a / b))
};

export function HexCalculator() {
  const [a, setA] = useState("2A");
  const [b, setB] = useState("F");
  const [op, setOp] = useState("+");

  const result = useMemo(() => {
    const x = parseInBase(a, 16);
    const y = parseInBase(b, 16);
    if (x === null || y === null) return null;
    return OPERATIONS[op](x, y);
  }, [a, b, op]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel>
        <CalculatorField
          label="Hex A"
          inputMode="text"
          value={a}
          onChange={(event) => setA(event.target.value)}
        />
        <CalculatorSelect
          label="Operation"
          value={op}
          onChange={(event) => setOp(event.target.value)}
        >
          {Object.keys(OPERATIONS).map((symbol) => (
            <option key={symbol} value={symbol}>
              {symbol}
            </option>
          ))}
        </CalculatorSelect>
        <CalculatorField
          label="Hex B"
          inputMode="text"
          value={b}
          onChange={(event) => setB(event.target.value)}
        />
        {result !== null ? (
          <CalculatorResults>
            <CalculatorResult
              label="Result (hex)"
              value={
                result < 0
                  ? `-${Math.abs(result).toString(16).toUpperCase()}`
                  : result.toString(16).toUpperCase()
              }
            />
            <CalculatorResult label="Result (decimal)" value={result} />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter valid hex digits (0 to 9, A to F). Division by zero is undefined.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>Memory addresses, register values and colours are all written in hex. Doing the math in hex saves you from converting every time.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">decimal(a) [op] decimal(b), converted back to hex</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>Hex has sixteen digits: 0 to 9, then A to F for 10 to 15. You add and subtract the same way as decimal, but you carry after 15.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>A is 10 and F is 15. FF is 255, the biggest value in one byte.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">2A (42) + F (15)</p>
              <p className="step">42 + 15 = 57</p>
              <p className="step">57 in hex = 39</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
