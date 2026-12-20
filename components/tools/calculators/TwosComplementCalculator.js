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
import { onesComplement, signedValue, toBinaryString, twosComplement } from "@/lib/numberSystems";

const WIDTHS = [4, 8, 16];

export function TwosComplementCalculator() {
  const [value, setValue] = useState("18");
  const [bits, setBits] = useState(8);

  const result = useMemo(() => {
    const n = Number(value);
    if (!Number.isInteger(n) || n < 0 || n >= 2 ** (bits - 1)) return null;
    const ones = onesComplement(n, bits);
    const twos = twosComplement(n, bits);
    return { ones, twos, check: signedValue(twos, bits) };
  }, [value, bits]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel>
        <CalculatorField
          label="Value (decimal, positive)"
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
        {result ? (
          <>
            <p className="bit-strip-caption">Original</p>
            <BitStrip bits={toBinaryString(Number(value), bits)} label="Original bits" />
            <p className="bit-strip-caption">Step 1: flip every bit</p>
            <BitStrip bits={toBinaryString(result.ones, bits)} label="One's complement bits" />
            <p className="bit-strip-caption">
              Step 2: add 1, this is two&rsquo;s complement
            </p>
            <BitStrip
              bits={toBinaryString(result.twos, bits)}
              markIndexes={[bits - 1]}
              label="Two's complement bits, sign bit marked"
            />
            <CalculatorResults>
              <CalculatorResult label="Two's complement" value={toBinaryString(result.twos, bits)} />
              <CalculatorResult label="Signed check" value={result.check} />
            </CalculatorResults>
          </>
        ) : (
          <p className="muted">
            Enter a positive whole number that fits in the chosen signed bit width.
          </p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>A computer has no minus sign, only bits. Two&rsquo;s complement is how it stores negative numbers.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">two's complement = NOT(value) + 1</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>Flip every bit, then add 1. The first bit becomes the sign: 0 is positive and 1 is negative.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>With 8 bits the range is −128 to 127. If your sensor gives 65,535 when you expect −1, you read a signed value as unsigned.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">18 in 8-bit binary: 00010010</p>
              <p className="step">One's complement: 11101101</p>
              <p className="step">Two's complement: 11101110 (+1)</p>
              <p className="step">Read as signed 8-bit: −18 ✓</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
