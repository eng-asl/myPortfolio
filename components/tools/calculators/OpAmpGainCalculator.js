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
import { OpAmpGainDiagram } from "../diagrams/OpAmpGainDiagram";

export function OpAmpGainCalculator() {
  const [config, setConfig] = useState("inverting");
  const [rf, setRf] = useState("10000");
  const [rin, setRin] = useState("1000");

  const gain = useMemo(() => {
    const feedback = Number(rf);
    const input = Number(rin);
    if (!Number.isFinite(feedback) || !Number.isFinite(input) || input === 0) {
      return null;
    }
    return config === "inverting" ? -(feedback / input) : 1 + feedback / input;
  }, [config, rf, rin]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact visual={<OpAmpGainDiagram config={config} />}>
        <CalculatorSelect
          label="Configuration"
          value={config}
          onChange={(event) => setConfig(event.target.value)}
        >
          <option value="inverting">Inverting</option>
          <option value="non-inverting">Non-inverting</option>
        </CalculatorSelect>
        <CalculatorField
          label="Feedback resistor (Rf)"
          suffix="Ω"
          value={rf}
          onChange={(event) => setRf(event.target.value)}
        />
        <CalculatorField
          label={config === "inverting" ? "Input resistor (Rin)" : "Ground resistor (Rg)"}
          suffix="Ω"
          value={rin}
          onChange={(event) => setRin(event.target.value)}
        />
        {gain !== null ? (
          <CalculatorResults>
            <CalculatorResult label="Gain" value={Number(gain.toPrecision(4))} unit="×" />
            <CalculatorResult
              label="Gain in dB"
              value={Number((20 * Math.log10(Math.abs(gain))).toPrecision(4))}
              unit="dB"
            />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter valid numbers; the input resistor can&rsquo;t be zero.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>An op-amp alone has a very high gain that you can&rsquo;t control. Two resistors in a feedback loop turn it into a fixed gain that you choose.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">Inverting: Gain = −Rf / Rin</p>
          <p className="mono">Non-inverting: Gain = 1 + Rf / Rg</p>
          <p>Rg is the resistor from the inverting input to ground; it uses the same resistance field as Rin in inverting mode.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>In the inverting circuit the gain is −Rf ÷ Rin, so the output is upside down. In the non-inverting circuit the gain is 1 + Rf ÷ Rin and the output keeps its direction.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>A non-inverting amplifier can never go below a gain of 1. The output also can&rsquo;t go past the supply voltage, whatever the gain says.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Inverting, Rf = 10 kΩ, Rin = 1 kΩ</p>
              <p className="step">Gain = −10,000 / 1,000</p>
              <p className="step">Gain = −10 (10× louder, inverted)</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
