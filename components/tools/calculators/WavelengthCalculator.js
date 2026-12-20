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
import { formatEngineering } from "@/lib/units";
import { WavelengthDiagram } from "../diagrams/WavelengthDiagram";

export function WavelengthCalculator() {
  const [speed, setSpeed] = useState("299792458");
  const [frequency, setFrequency] = useState("100000000");

  const wavelength = useMemo(() => {
    const v = Number(speed);
    const f = Number(frequency);
    if (!Number.isFinite(v) || !Number.isFinite(f) || f === 0) return null;
    return v / f;
  }, [speed, frequency]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact visual={<WavelengthDiagram wavelength={wavelength} caption="Wavelength is the physical length of one full repeat" />}>
        <CalculatorField
          label="Wave speed"
          suffix="m/s"
          value={speed}
          onChange={(event) => setSpeed(event.target.value)}
        />
        <CalculatorField
          label="Frequency"
          suffix="Hz"
          value={frequency}
          onChange={(event) => setFrequency(event.target.value)}
        />
        {wavelength !== null ? (
          <CalculatorResults>
            <CalculatorResult label="Wavelength" value={formatEngineering(wavelength, "m")} />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter valid numbers; frequency can&rsquo;t be zero.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>The wavelength is the length of one full wave. It depends on how fast the wave travels and how many times it repeats each second.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">λ = v / f</p>
          <p>λ is wavelength in meters, v is wave speed in m/s, f is frequency in Hz.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>Divide the speed by the frequency. A higher frequency means a shorter wave. Use 343 m/s for sound in air and about 3 × 10⁸ m/s for radio.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>A Wi-Fi signal at 2.4 GHz has a wavelength of about 12.5 cm. This is why its antennas are small.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">v = speed of light = 3 × 10⁸ m/s</p>
              <p className="step">f = 100 MHz (FM radio) = 1 × 10⁸ Hz</p>
              <p className="step">λ = 3×10⁸ ÷ 1×10⁸ = 3 m</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
