"use client";

import { useMemo, useState } from "react";
import {
  CalculatorField,
  CalculatorLearning,
  CalculatorPanel,
  CalculatorResult,
  CalculatorResults,
  ColorSwatchPicker,
  LearningDisclosure,
  ToolSection,
  WorkedExample
} from "../CalculatorUI";
import {
  DIGIT_COLORS,
  MULTIPLIER_COLORS,
  TOLERANCE_COLORS,
  bandsForOhms,
  formatOhms,
  parseOhms
} from "@/lib/resistorColors";
import { ResistorView } from "../ResistorView";

export function ResistorColorCodeCalculator() {
  const [d1, setD1] = useState(1); // Brown
  const [d2, setD2] = useState(0); // Black
  const [mult, setMult] = useState(100); // Red
  const [tol, setTol] = useState(5); // Gold
  const [typed, setTyped] = useState("");

  const value = useMemo(() => (d1 * 10 + d2) * mult, [d1, d2, mult]);
  const min = value * (1 - tol / 100);
  const max = value * (1 + tol / 100);

  const bandHexes = [
    DIGIT_COLORS.find((c) => c.digit === d1)?.hex,
    DIGIT_COLORS.find((c) => c.digit === d2)?.hex,
    MULTIPLIER_COLORS.find((c) => c.multiplier === mult)?.hex,
    TOLERANCE_COLORS.find((c) => c.tolerance === tol)?.hex
  ];

  const bandSettings = [
    { colors: DIGIT_COLORS, key: "digit", value: d1, set: setD1 },
    { colors: DIGIT_COLORS, key: "digit", value: d2, set: setD2 },
    { colors: MULTIPLIER_COLORS, key: "multiplier", value: mult, set: setMult },
    { colors: TOLERANCE_COLORS, key: "tolerance", value: tol, set: setTol }
  ];
  const nextColor = (index) => {
    const { colors, key, value: current, set } = bandSettings[index];
    const at = colors.findIndex((color) => color[key] === current);
    set(colors[(at + 1) % colors.length][key]);
  };
  const typeValue = (event) => {
    setTyped(event.target.value);
    const found = bandsForOhms(parseOhms(event.target.value), 2);
    if (!found) return;
    [setD1, setD2].forEach((set, index) => set(found.digits[index]));
    setMult(found.multiplier);
  };

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact visual={<ResistorView bands={bandHexes} onBand={nextColor} />}>
        <ColorSwatchPicker label="1st digit" colors={DIGIT_COLORS} value={d1} onChange={setD1} colorKey="digit" />
        <ColorSwatchPicker label="2nd digit" colors={DIGIT_COLORS} value={d2} onChange={setD2} colorKey="digit" />
        <ColorSwatchPicker label="Multiply by" colors={MULTIPLIER_COLORS} value={mult} onChange={setMult} colorKey="multiplier" />
        <ColorSwatchPicker label="Tolerance" colors={TOLERANCE_COLORS} value={tol} onChange={setTol} colorKey="tolerance" />
        <CalculatorField label="Or type the value" placeholder="4.7k" value={typed} onChange={typeValue} inputMode="text" />
        <CalculatorResults>
          <CalculatorResult label="Resistance" value={formatOhms(value)} />
          <CalculatorResult label="It can really be" value={`${formatOhms(min)} to ${formatOhms(max)}`} />
        </CalculatorResults>
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>A resistor is too small to print a number on, so the value is painted as colours.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">R = (D1 × 10 + D2) × Multiplier</p>
          <p>
            D1 and D2 are the first two digits, read left to right starting from the band closest to
            the edge of the resistor.
          </p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>The first two bands are digits, the third is the multiplier and the fourth is the tolerance. Start from the band closest to the edge. Gold or silver is usually the last one.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>The colours from 0 to 9 are: black, brown, red, orange, yellow, green, blue, violet, grey, white.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Bands: Brown, Black, Red, Gold</p>
              <p className="step">Digits: 1, 0 → 10</p>
              <p className="step">Multiplier: Red → ×100</p>
              <p className="step">R = 10 × 100 = 1,000 Ω = 1 kΩ ± 5%</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
