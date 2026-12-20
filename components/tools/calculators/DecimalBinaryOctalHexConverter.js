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

const BASES = [
  { label: "Decimal", value: 10 },
  { label: "Binary", value: 2 },
  { label: "Octal", value: 8 },
  { label: "Hexadecimal", value: 16 }
];

export function DecimalBinaryOctalHexConverter() {
  const [value, setValue] = useState("42");
  const [base, setBase] = useState(10);

  const decimal = useMemo(() => parseInBase(value, base), [value, base]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel>
        <CalculatorSelect
          label="Input is in"
          value={base}
          onChange={(event) => setBase(Number(event.target.value))}
        >
          {BASES.map((b) => (
            <option key={b.value} value={b.value}>
              {b.label}
            </option>
          ))}
        </CalculatorSelect>
        <CalculatorField
          label="Value"
          inputMode="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        {decimal !== null ? (
          <CalculatorResults>
            <CalculatorResult label="Decimal" value={decimal.toString(10)} />
            <CalculatorResult label="Binary" value={decimal.toString(2)} />
            <CalculatorResult label="Octal" value={decimal.toString(8)} />
            <CalculatorResult label="Hex" value={decimal.toString(16).toUpperCase()} />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter a value valid for the selected base.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>42, 101010, 52 and 2A are the same number written in four different ways. The base only says how many digits you have before you move to the next column.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">value = Σ (digit × base^position)</p>
          <p>
            Read right to left, each digit is worth the digit times the base raised to how many places
            it sits from the end.
          </p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>Read from the right. Each digit is multiplied by the base raised to its position, then everything is added.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>Four bits are exactly one hex digit. Split the binary number into groups of four from the right and you can read the hex directly.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Decimal 42</p>
              <p className="step">42 ÷ 2 repeatedly → binary 101010</p>
              <p className="step">Group in fours: 0010 1010 → hex 2A</p>
              <p className="step">Group in threes: 101 010 → octal 52</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
