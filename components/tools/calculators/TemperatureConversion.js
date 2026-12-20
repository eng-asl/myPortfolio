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

function toCelsius(value, unit) {
  if (unit === "C") return value;
  if (unit === "F") return ((value - 32) * 5) / 9;
  return value - 273.15;
}

export function TemperatureConversion() {
  const [value, setValue] = useState("25");
  const [unit, setUnit] = useState("C");

  const celsius = useMemo(() => {
    const n = Number(value);
    return Number.isFinite(n) ? toCelsius(n, unit) : null;
  }, [value, unit]);

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel>
        <CalculatorField
          label="Value"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <CalculatorSelect
          label="Unit"
          value={unit}
          onChange={(event) => setUnit(event.target.value)}
        >
          <option value="C">Celsius (°C)</option>
          <option value="F">Fahrenheit (°F)</option>
          <option value="K">Kelvin (K)</option>
        </CalculatorSelect>
        {celsius !== null ? (
          <CalculatorResults>
            <CalculatorResult label="Celsius" value={Number(celsius.toPrecision(6))} unit="°C" />
            <CalculatorResult
              label="Fahrenheit"
              value={Number(((celsius * 9) / 5 + 32).toPrecision(6))}
              unit="°F"
            />
            <CalculatorResult
              label="Kelvin"
              value={Number((celsius + 273.15).toPrecision(6))}
              unit="K"
            />
          </CalculatorResults>
        ) : (
          <p className="muted">Enter a valid number.</p>
        )}
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>Celsius, Fahrenheit and Kelvin measure the same thing with a different zero and a different step.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">°F = °C × 9/5 + 32</p>
          <p className="mono">K = °C + 273.15</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>Kelvin has the same step as Celsius, so you only add 273.15. Fahrenheit has a smaller step, so you multiply by 9/5 first and then add 32.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>Multiply first, then add. To go back, subtract 32 first, then multiply by 5/9.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">25°C</p>
              <p className="step">°F = 25 × 9/5 + 32 = 77°F</p>
              <p className="step">K = 25 + 273.15 = 298.15 K</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
