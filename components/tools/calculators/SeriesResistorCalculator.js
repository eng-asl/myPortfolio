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
import { SeriesResistorDiagram } from "../diagrams/SeriesResistorDiagram";

const MIN_RESISTORS = 2;
const MAX_RESISTORS = 8;

export function SeriesResistorCalculator() {
  const [values, setValues] = useState(["220", "330", "470"]);

  const numbers = values.map((v) => Number(v)).filter((n) => Number.isFinite(n) && n > 0);
  const total = useMemo(() => numbers.reduce((sum, n) => sum + n, 0), [numbers]);

  function update(index, next) {
    setValues((prev) => prev.map((v, i) => (i === index ? next : v)));
  }

  function addResistor() {
    setValues((prev) => (prev.length >= MAX_RESISTORS ? prev : [...prev, ""]));
  }

  function removeResistor(index) {
    setValues((prev) => (prev.length <= MIN_RESISTORS ? prev : prev.filter((_, i) => i !== index)));
  }

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact visual={<SeriesResistorDiagram count={values.length} />}>
        {values.map((value, index) => (
          <div className="calculator-list-row" key={index}>
            <CalculatorField
              label={`R${index + 1}`}
              suffix="Ω"
              value={value}
              onChange={(event) => update(index, event.target.value)}
            />
            {values.length > MIN_RESISTORS ? (
              <button
                type="button"
                className="calculator-list-remove"
                onClick={() => removeResistor(index)}
                aria-label={`Remove R${index + 1}`}
              >
                ×
              </button>
            ) : null}
          </div>
        ))}
        {values.length < MAX_RESISTORS ? (
          <button type="button" className="calculator-list-add" onClick={addResistor}>
            + Add resistor
          </button>
        ) : null}
        <CalculatorResults>
          <CalculatorResult label="Total resistance" value={formatOhms(total)} />
        </CalculatorResults>
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>Resistors one after the other have only one path, so the same current passes through all of them.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">R_total = R1 + R2 + R3 + …</p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>Each resistor adds its own resistance to the total. There is nothing to flip, you only add.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>The answer must be bigger than your biggest resistor. If it isn&rsquo;t, you typed a wrong unit.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">R1 = 220 Ω, R2 = 330 Ω, R3 = 470 Ω</p>
              <p className="step">R_total = 220 + 330 + 470</p>
              <p className="step">R_total = 1,020 Ω</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
