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
import { formatOhms } from "@/lib/resistorColors";
import { LedCircuitDiagram } from "../diagrams/LedCircuitDiagram";

function computeLedResistor(supply, forward, current) {
  if (![supply, forward, current].every(Number.isFinite) || current <= 0) {
    return null;
  }
  const drop = supply - forward;
  if (drop <= 0) return null;
  const resistance = drop / current;
  const power = drop * current;
  return { resistance, power };
}

export function LedSeriesResistorCalculator() {
  const [supply, setSupply] = useState("5");
  const [forward, setForward] = useState("2");
  const [current, setCurrent] = useState("20");

  const result = useMemo(
    () => computeLedResistor(Number(supply), Number(forward), Number(current) / 1000),
    [supply, forward, current]
  );

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact visual={<LedCircuitDiagram safe={Boolean(result)} />}>
        <CalculatorField
          label="Supply voltage"
          suffix="V"
          value={supply}
          onChange={(event) => setSupply(event.target.value)}
        />
        <CalculatorField
          label="LED forward voltage"
          suffix="V"
          value={forward}
          onChange={(event) => setForward(event.target.value)}
        />
        <CalculatorField
          label="Target current"
          suffix="mA"
          value={current}
          onChange={(event) => setCurrent(event.target.value)}
        />
        {result ? (
          <CalculatorResults>
            <CalculatorResult label="Series resistor" value={formatOhms(result.resistance)} />
            <CalculatorResult
              label="Resistor power"
              value={Number(result.power.toPrecision(3))}
              unit="W"
            />
          </CalculatorResults>
        ) : (
          <p className="tool-input-notice">
            Impossible combination: {supply || 0} V supply can&rsquo;t exceed a {forward || 0} V LED forward
            drop. Raise the supply voltage or choose an LED with a lower forward voltage.
          </p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>An LED does not limit its own current. If you connect it directly to the supply, it takes too much and burns. The series resistor is what protects it.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">R = (Vsupply − Vforward) / Iforward</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>The LED keeps its forward voltage, and the resistor takes what is left. Divide that leftover voltage by the current you want.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>If the exact value is not available, take the next higher one. The LED will be a little dimmer, but safe.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Vsupply = 5 V, Vforward = 2 V, I = 20 mA</p>
              <p className="step">R = (5 − 2) / 0.02</p>
              <p className="step">R = 150 Ω</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
