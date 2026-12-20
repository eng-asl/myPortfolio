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
import { SineWaveDiagram } from "../diagrams/SineWaveDiagram";

const SQRT2 = Math.SQRT2;

export function RmsVoltageCalculator() {
  const [mode, setMode] = useState("peak");
  const [value, setValue] = useState("325");

  const result = useMemo(() => {
    const v = Number(value);
    if (!Number.isFinite(v) || v < 0) return null;
    const peak = mode === "peak" ? v : v / 2;
    return { peak, peakToPeak: peak * 2, rms: peak / SQRT2 };
  }, [value, mode]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel
        compact
        visual={(
          <SineWaveDiagram peak={result?.peak} caption="Zero-offset sine wave: RMS = peak ÷ √2 ≈ 70.7% of peak. Equivalent DC heating voltage across the same resistance; not the average voltage." />
        )}
      >
        <CalculatorSelect
          label="I have"
          value={mode}
          onChange={(event) => setMode(event.target.value)}
        >
          <option value="peak">Peak voltage</option>
          <option value="peak-to-peak">Peak-to-peak voltage</option>
        </CalculatorSelect>
        <CalculatorField
          label={mode === "peak" ? "Peak voltage" : "Peak-to-peak voltage"}
          suffix="V"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        {result ? (
          <CalculatorResults>
            <CalculatorResult
              label="RMS voltage"
              value={Number(result.rms.toPrecision(4))}
              unit="V"
            />
            <CalculatorResult
              label="Peak-to-peak"
              value={Number(result.peakToPeak.toPrecision(4))}
              unit="V"
            />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter a valid, non-negative voltage.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>AC voltage changes all the time, so one number is not enough to describe it. RMS is the DC voltage that gives the same heat in a resistor.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">Vrms = Vpeak / √2</p>
          <p>Applies to a sine wave. √2 ≈ 1.414.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>For a clean sine wave, RMS is the peak divided by √2. This is only true for a sine wave, not for a square wave or PWM.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>RMS is about 70.7% of the peak. Egyptian mains at 220 V RMS reaches about 311 V at the peak.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Vpeak = 325 V (typical 230 V mains)</p>
              <p className="step">Vrms = 325 ÷ √2</p>
              <p className="step">Vrms ≈ 230 V</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
