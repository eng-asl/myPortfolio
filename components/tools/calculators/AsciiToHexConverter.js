"use client";

import { useMemo, useState } from "react";
import {
  CalculatorLearning,
  CalculatorPanel,
  CalculatorResult,
  CalculatorResults,
  CalculatorTextArea,
  LearningDisclosure,
  ToolSection,
  WorkedExample
} from "../CalculatorUI";
import { asciiToHex } from "@/lib/numberSystems";

// Renders each character's own token so spaces and newlines stay visible instead of collapsing
// into invisible gaps in the hex output.
function visibleChar(char) {
  if (char === " ") return "·";
  if (char === "\n") return "↵";
  if (char === "\t") return "⇥";
  return char;
}

export function AsciiToHexConverter() {
  const [text, setText] = useState("Hi there!");

  const hex = useMemo(() => (text ? asciiToHex(text) : ""), [text]);
  const chars = Array.from(text);
  const hexTokens = hex ? hex.split(" ") : [];

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel>
        <CalculatorTextArea
          label="Text"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        {chars.length ? (
          <>
            <p className="bit-strip-caption">Characters (· = space, ↵ = newline)</p>
            <div className="bit-strip">
              {chars.map((char, index) => (
                <span key={index} className="bit-cell">
                  {visibleChar(char)}
                </span>
              ))}
            </div>
            <p className="bit-strip-caption">Hex bytes</p>
            <div className="bit-strip">
              {hexTokens.map((token, index) => (
                <span key={index} className="bit-cell">
                  {token}
                </span>
              ))}
            </div>
          </>
        ) : null}
        <CalculatorResults>
          <CalculatorResult label="Hex bytes" value={hex || "-"} />
        </CalculatorResults>
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>A computer does not store the letter A. It stores the number 65. ASCII is the table that gives every character a number, and hex is the short way to write that number.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">hex = ASCII_code(char).toString(16)</p>
          <p>Repeated for every character in the string, left to right.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>Each character is looked up in the table, then its number is written as two hex digits. This is what you see in a serial monitor or a hex dump.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>One character is one byte, and one byte is two hex digits. Standard ASCII stops at 127 (7F).</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Text: "Hi"</p>
              <p className="step">'H' = 72 decimal = 48 hex</p>
              <p className="step">'i' = 105 decimal = 69 hex</p>
              <p className="step">Result: 48 69</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
