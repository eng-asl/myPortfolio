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
import { shiftValue, toBinaryString } from "@/lib/numberSystems";

const WIDTHS = [4, 8, 16];

export function BinaryBitShiftCalculator() {
  const [value, setValue] = useState("5");
  const [amount, setAmount] = useState("2");
  const [direction, setDirection] = useState("left");
  const [bits, setBits] = useState(8);

  const n = Number(value);
  const shift = Number(amount);
  const validInputs = Number.isInteger(n) && Number.isInteger(shift) && shift >= 0;

  const result = useMemo(() => {
    if (!validInputs) return null;
    return shiftValue(n, bits, shift, direction);
  }, [validInputs, n, bits, shift, direction]);

  const clampedShift = Math.min(shift, bits);
  const beforeBits = validInputs ? toBinaryString(n, bits) : null;
  const afterBits = result !== null ? toBinaryString(result, bits) : null;
  const droppedIndexes =
    validInputs && beforeBits
      ? direction === "left"
        ? Array.from({ length: clampedShift }, (_, i) => i)
        : Array.from({ length: clampedShift }, (_, i) => bits - 1 - i)
      : [];
  const newIndexes =
    validInputs && afterBits
      ? direction === "left"
        ? Array.from({ length: clampedShift }, (_, i) => bits - 1 - i)
        : Array.from({ length: clampedShift }, (_, i) => i)
      : [];

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel>
        <CalculatorField
          label="Value (decimal)"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <CalculatorField
          label="Shift amount"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
        />
        <CalculatorSelect
          label="Direction"
          value={direction}
          onChange={(event) => setDirection(event.target.value)}
        >
          <option value="left">Left (≪)</option>
          <option value="right">Right (≫)</option>
        </CalculatorSelect>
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
        {result !== null && beforeBits && afterBits ? (
          <>
            <p className="bit-strip-caption">Before</p>
            <BitStrip bits={beforeBits} markIndexes={droppedIndexes} label={`Before shift: ${beforeBits}`} />
            <p className="bit-strip-caption">
              After ({direction === "left" ? "≪" : "≫"} {clampedShift}, gold = dropped / new)
            </p>
            <BitStrip bits={afterBits} markIndexes={newIndexes} label={`After shift: ${afterBits}`} />
            <CalculatorResults>
              <CalculatorResult label="Result (binary)" value={afterBits} />
              <CalculatorResult label="Result (decimal)" value={result} />
            </CalculatorResults>
          </>
        ) : (
          <p className="muted">Enter a whole number value and shift amount.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>Every bit is worth double the bit on its right. So moving all the bits one place left doubles the number, and moving them one place right halves it.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">value ≪ n = value × 2ⁿ</p>
          <p className="mono">value ≫ n = value ÷ 2ⁿ (rounded down)</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>A shift by n places multiplies or divides by 2ⁿ. Shifting left by 3 is the same as × 8. Bits that fall off the edge are lost.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>Left makes it bigger, right makes it smaller. In firmware you use it to reach one bit in a register, like 1 &lt;&lt; 5.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">5 in 8-bit binary: 00000101</p>
              <p className="step">Shift left by 2: 00010100</p>
              <p className="step">= 20 (5 × 2² = 5 × 4)</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
