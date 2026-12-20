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
import { describeHexToAsciiError, hexToAscii } from "@/lib/numberSystems";

export function HexToAsciiConverter() {
  const [hex, setHex] = useState("48 65 6C 6C 6F");

  const text = useMemo(() => hexToAscii(hex), [hex]);
  const error = useMemo(() => (text === null ? describeHexToAsciiError(hex) : null), [hex, text]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel>
        <CalculatorField
          label="Hex bytes"
          inputMode="text"
          value={hex}
          onChange={(event) => setHex(event.target.value)}
        />
        {text !== null ? (
          <CalculatorResults>
            <CalculatorResult label="Text" value={text || "-"} />
          </CalculatorResults>
        ) : (
          <p className="tool-input-notice">{error}</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>This is the opposite of ASCII to hex. You have the raw bytes from a device and you want to read the text.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">char = String.fromCharCode(parseInt(byte, 16))</p>
          <p>Applied to each two-digit hex byte, in order.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>Split the hex into pairs. Each pair is one byte, and each byte is one character in the ASCII table.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>If the number of digits is odd, a digit is missing. Check where you copied it from.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Hex: 48 69</p>
              <p className="step">48 hex = 72 decimal = 'H'</p>
              <p className="step">69 hex = 105 decimal = 'i'</p>
              <p className="step">Result: "Hi"</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
