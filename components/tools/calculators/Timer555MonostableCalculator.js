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
import { CAPACITANCE_UNITS, formatEngineering } from "@/lib/units";
import { Timer555Behavior } from "../Timer555Behavior";

export function Timer555MonostableCalculator() {
  const [r, setR] = useState("100000");
  const [c, setC] = useState("10");
  const [cUnit, setCUnit] = useState(1e-6); // µF

  const pulseWidth = useMemo(() => {
    const resistance = Number(r);
    const capacitance = Number(c) * cUnit;
    if (!Number.isFinite(resistance) || !Number.isFinite(capacitance)) {
      return null;
    }
    return 1.1 * resistance * capacitance;
  }, [r, c, cUnit]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact visual={<Timer555Behavior key={`${r}-${c}-${cUnit}`} mode="monostable" high={pulseWidth} />}>
        <CalculatorField
          label="Resistance"
          suffix="Ω"
          value={r}
          onChange={(event) => setR(event.target.value)}
        />
        <CalculatorField
          label="Capacitance"
          value={c}
          onChange={(event) => setC(event.target.value)}
        />
        <CalculatorSelect
          label="Capacitance unit"
          value={cUnit}
          onChange={(event) => setCUnit(Number(event.target.value))}
        >
          {CAPACITANCE_UNITS.map((unit) => (
            <option key={unit.label} value={unit.factor}>
              {unit.label}
            </option>
          ))}
        </CalculatorSelect>
        {pulseWidth !== null ? (
          <CalculatorResults>
            <CalculatorResult label="Pulse width" value={formatEngineering(pulseWidth, "s")} />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter valid numbers to see the result.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>In this mode the 555 waits. When you trigger it, it gives one pulse with a fixed length, then it goes back to waiting.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">T = 1.1 × R × C</p>
          <p>T is the pulse width in seconds, R in ohms, C in farads.</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>The trigger starts charging the capacitor through the resistor. The output stays high until the capacitor reaches two thirds of the supply voltage.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>It is the RC time constant × 1.1. Return the trigger high before the pulse ends, because holding it low can make the pulse longer.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">R = 100 kΩ, C = 10 µF</p>
              <p className="step">T = 1.1 × 100,000 × 0.00001</p>
              <p className="step">T = 1.1 seconds</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
