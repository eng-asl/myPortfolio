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

const FIVE_BAND_TOLERANCES = TOLERANCE_COLORS.filter((color) => color.name !== "None");

export function FiveBandResistorColorCodeCalculator() {
  const [d1, setD1] = useState(1); // Brown
  const [d2, setD2] = useState(0); // Black
  const [d3, setD3] = useState(0); // Black
  const [mult, setMult] = useState(10); // Brown
  const [tol, setTol] = useState(1); // Brown
  const [typed, setTyped] = useState("");

  const value = useMemo(() => (d1 * 100 + d2 * 10 + d3) * mult, [d1, d2, d3, mult]);
  const min = value * (1 - tol / 100);

  const bandHexes = [
    DIGIT_COLORS.find((c) => c.digit === d1)?.hex,
    DIGIT_COLORS.find((c) => c.digit === d2)?.hex,
    DIGIT_COLORS.find((c) => c.digit === d3)?.hex,
    MULTIPLIER_COLORS.find((c) => c.multiplier === mult)?.hex,
    TOLERANCE_COLORS.find((c) => c.tolerance === tol)?.hex
  ];
  const max = value * (1 + tol / 100);

  const bandSettings = [
    { colors: DIGIT_COLORS, key: "digit", value: d1, set: setD1 },
    { colors: DIGIT_COLORS, key: "digit", value: d2, set: setD2 },
    { colors: DIGIT_COLORS, key: "digit", value: d3, set: setD3 },
    { colors: MULTIPLIER_COLORS, key: "multiplier", value: mult, set: setMult },
    { colors: FIVE_BAND_TOLERANCES, key: "tolerance", value: tol, set: setTol }
  ];
  const nextColor = (index) => {
    const { colors, key, value: current, set } = bandSettings[index];
    const at = colors.findIndex((color) => color[key] === current);
    set(colors[(at + 1) % colors.length][key]);
  };
  const typeValue = (event) => {
    setTyped(event.target.value);
    const found = bandsForOhms(parseOhms(event.target.value), 3);
    if (!found) return;
    [setD1, setD2, setD3].forEach((set, index) => set(found.digits[index]));
    setMult(found.multiplier);
  };

  return (
    <div className="article-body" data-calculator-experience>
      <CalculatorPanel compact visual={<ResistorView bands={bandHexes} onBand={nextColor} />}>
        <ColorSwatchPicker label="1st digit" colors={DIGIT_COLORS} value={d1} onChange={setD1} colorKey="digit" />
        <ColorSwatchPicker label="2nd digit" colors={DIGIT_COLORS} value={d2} onChange={setD2} colorKey="digit" />
        <ColorSwatchPicker label="3rd digit" colors={DIGIT_COLORS} value={d3} onChange={setD3} colorKey="digit" />
        <ColorSwatchPicker label="Multiply by" colors={MULTIPLIER_COLORS} value={mult} onChange={setMult} colorKey="multiplier" />
        <ColorSwatchPicker label="Tolerance" colors={FIVE_BAND_TOLERANCES} value={tol} onChange={setTol} colorKey="tolerance" />
        <CalculatorField label="Or type the value" placeholder="4.7k" value={typed} onChange={typeValue} inputMode="text" />
        <CalculatorResults>
          <CalculatorResult label="Resistance" value={formatOhms(value)} />
          <CalculatorResult label="It can really be" value={`${formatOhms(min)} to ${formatOhms(max)}`} />
        </CalculatorResults>
      </CalculatorPanel>

      <CalculatorLearning>
        <ToolSection title="What does it mean?">
          <p>Precise resistors need three digits, not two, so they have one more band. Everything else is the same as the 4-band code.</p>
        </ToolSection>

        <ToolSection title="The formula">
          <p className="mono">R = (D1 × 100 + D2 × 10 + D3) × Multiplier</p>
          <p>
            D1, D2, and D3 are the first three digits, read from the band nearest the resistor&rsquo;s
            edge inward.
          </p>
        </ToolSection>

        <LearningDisclosure>
          <ToolSection title="How does it work?">
          <p>The first three bands are the digits, the fourth is the multiplier and the fifth is the tolerance. Start from the band closest to the edge.</p>
        </ToolSection>

          <ToolSection title="What should I remember?">
          <p>Brown on the last band means 1%. If you read the resistor and the value looks strange, turn it around and read it again.</p>
        </ToolSection>

          <ToolSection title="Example">
            <WorkedExample>
              <p className="step">Bands: Brown, Black, Black, Brown, Brown</p>
              <p className="step">Digits: 1, 0, 0 → 100</p>
              <p className="step">Multiplier: Brown → ×10</p>
              <p className="step">R = 100 × 10 = 1,000 Ω = 1 kΩ ± 1%</p>
            </WorkedExample>
          </ToolSection>
        </LearningDisclosure>
      </CalculatorLearning>
    </div>
  );
}
