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
import { BitStrip } from "../BitStrip";
import { onesComplement, toBinaryString } from "@/lib/numberSystems";

const WIDTHS = [4, 8, 16];

export function OnesComplementCalculator() {
  const [value, setValue] = useState("18");
  const [bits, setBits] = useState(8);

  const result = useMemo(() => {
    const n = Number(value);
    if (!Number.isInteger(n) || n < 0 || n >= 2 ** bits) return null;
    return onesComplement(n, bits);
  }, [value, bits]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel>
        <CalculatorField
          label="Value (decimal)"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <CalculatorSelect
          label="Bit width"
          value={bits}
          onChange={(event) => setBits(Number(event.target.value))}
        >
          {WIDTHS.map((w) => (
            <option key={w} value={w}>
              {w}-bit
            </option>
          ))}
        </CalculatorSelect>
        {result !== null ? (
          <>
            <p className="bit-strip-caption">Original</p>
            <BitStrip bits={toBinaryString(Number(value), bits)} label="Original bits" />
            <p className="bit-strip-caption">Every bit flipped</p>
            <BitStrip bits={toBinaryString(result, bits)} label="Complement bits" />
            <CalculatorResults>
              <CalculatorResult label="One's complement" value={toBinaryString(result, bits)} />
              <CalculatorResult label="As decimal" value={result} />
            </CalculatorResults>
          </>
        ) : (
          <p className="muted">Enter a whole number that fits in the chosen bit width.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>One&rsquo;s complement means flipping every bit: 0 becomes 1 and 1 becomes 0.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">complement = NOT(value)</p>
          <p>Applied bit by bit, at whatever bit width you&rsquo;re working in.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>Write the number at a fixed width, like 8 bits, then flip each digit. The width matters, because the zeros on the left also flip.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>The number plus its one&rsquo;s complement is always all ones. This is also the first step of two&rsquo;s complement.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">18 in 8-bit binary: 00010010</p>
              <p className="step">Flip every bit: 11101101</p>
              <p className="step">= 237 (unsigned)</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
