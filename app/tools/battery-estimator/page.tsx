"use client";

import React, { useState, useMemo } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { ToolRange } from "@/components/tools/ToolRange";
import { ToolResultCard } from "@/components/tools/ToolResultCard";
import { BATTERY_FIELD_RANGES, estimateBatteryLife, formatBatteryLife } from "@/lib/tools/battery-math";
import { BATTERY_CHIP_PRESETS, getBatteryChipPreset } from "@/lib/tools/battery-presets";

export default function BatteryEstimatorPage() {
  const [inputs, setInputs] = useState({
    capacityMah: 2000,
    usableCapacityPercent: 100,
    activeCurrentMa: 120,
    activeDurationMs: 500,
    wifiEnabled: true,
    wifiCurrentMa: 140,
    wifiDurationMs: 2000,
    sleepCurrentUa: 10,
    sleepDurationSec: 300
  });
  const [presetId, setPresetId] = useState("");
  const [presetBoardType, setPresetBoardType] = useState<"bareChipUa" | "devBoardUa">("devBoardUa");
  const [notices, setNotices] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : Number(value)
    }));
    if (notices[name]) setNotices((prev) => ({ ...prev, [name]: "" }));
  };

  // Number fields have no HTML max, so a visitor can type anything. On blur we clamp the
  // displayed value to the same range the calculation uses and say so - the calculation must
  // never use a number the visitor cannot see reflected in the field.
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const name = e.target.name as keyof typeof BATTERY_FIELD_RANGES;
    const range = BATTERY_FIELD_RANGES[name];
    if (!range) return;
    setInputs((prev) => {
      const raw = prev[name as keyof typeof prev] as number;
      if (!Number.isFinite(raw)) {
        setNotices((n) => ({ ...n, [name]: `${range.label} must be a number. Reset to ${range.default.toLocaleString()} ${range.unit}.` }));
        return { ...prev, [name]: range.default };
      }
      const clamped = Math.max(range.min, Math.min(range.max, raw));
      if (clamped !== raw) {
        setNotices((n) => ({
          ...n,
          [name]: `${range.label} is capped to ${range.min.toLocaleString()} to ${range.max.toLocaleString()} ${range.unit}; set to ${clamped.toLocaleString()} ${range.unit}.`
        }));
        return { ...prev, [name]: clamped };
      }
      return prev;
    });
  };

  const activePreset = getBatteryChipPreset(presetId);

  const applyPreset = (nextPresetId: string, boardType: "bareChipUa" | "devBoardUa" = presetBoardType) => {
    setPresetId(nextPresetId);
    const preset = getBatteryChipPreset(nextPresetId);
    const value = preset ? preset[boardType] : null;
    if (typeof value === "number") {
      setInputs((prev) => ({ ...prev, sleepCurrentUa: value }));
    }
  };

  const results = useMemo(() => estimateBatteryLife(inputs), [inputs]);
  const effectiveCapacityMah = inputs.capacityMah * (inputs.usableCapacityPercent / 100);

  const phases = results.phaseConsumptionMah as { sleep: number; active: number; wifi: number } | undefined;
  const cycle = (results.cycleConsumptionMah as number) || 1;
  const shares = [
    { name: "sleep", label: "Sleep", percent: ((phases?.sleep ?? 0) / cycle) * 100 },
    { name: "active", label: "Awake", percent: ((phases?.active ?? 0) / cycle) * 100 },
    { name: "wifi", label: "Wi-Fi", percent: ((phases?.wifi ?? 0) / cycle) * 100 }
  ];
  const biggest = shares.reduce((top, part) => (part.percent > top.percent ? part : top));
  const advice = {
    sleep: "Sleep takes the most. Use a board with a lower sleep current, because waking up less often will not help much.",
    active: "Being awake takes the most. Make this part shorter or wake up less often.",
    wifi: "Wi-Fi takes the most. Send less often, or collect a few readings and send them together."
  }[biggest.name as "sleep" | "active" | "wifi"];

  const range = (
    name: keyof typeof BATTERY_FIELD_RANGES,
    label: string,
    extra: { hint?: string; step?: number; disabled?: boolean } = {}
  ) => {
    const { min, max, unit } = BATTERY_FIELD_RANGES[name];
    return (
      <ToolRange
        id={name} name={name} label={label} unit={unit} min={min} max={max} step={extra.step}
        value={inputs[name as keyof typeof inputs] as number} disabled={extra.disabled} notice={notices[name]}
        hint={extra.hint ?? `From ${min.toLocaleString()} to ${max.toLocaleString()} ${unit}`}
        onChange={handleChange} onBlur={handleBlur}
      />
    );
  };

  return (
    <ToolShell
      slug="battery-estimator"
      title="ESP32 Battery Life & Power Estimator"
      description="Your ESP32 sleeps, wakes up, sends over Wi-Fi and sleeps again. Put your numbers and see how long the battery lasts."
    >
      <div className="tool-controls battery-estimator">
        <section className="tool-phase-group" aria-labelledby="phase-battery">
          <h2 id="phase-battery" className="tool-phase-heading">Battery</h2>
          {range("capacityMah", "Capacity")}
          {range("usableCapacityPercent", "Usable part", { hint: "The share of the rated capacity you can use before the cutoff voltage. Lower it for an old battery or a cold place." })}
        </section>

        <section className="tool-phase-group" aria-labelledby="phase-sleep">
          <h2 id="phase-sleep" className="tool-phase-heading">Deep sleep</h2>
          <div className="battery-chip">
            <label htmlFor="chipPreset">Board</label>
            <select id="chipPreset" value={presetId} onChange={(event) => applyPreset(event.target.value)}>
              <option value="">I will type the value</option>
              {BATTERY_CHIP_PRESETS.map((preset) => <option key={preset.id} value={preset.id}>{preset.label}</option>)}
            </select>
            {activePreset && typeof activePreset.bareChipUa === "number" ? (
              <select
                aria-label="Dev board or bare chip"
                value={presetBoardType}
                onChange={(event) => {
                  const boardType = event.target.value as "bareChipUa" | "devBoardUa";
                  setPresetBoardType(boardType);
                  applyPreset(presetId, boardType);
                }}
              >
                <option value="devBoardUa">Dev board ({activePreset.devBoardUa} µA)</option>
                <option value="bareChipUa">Bare chip ({activePreset.bareChipUa} µA)</option>
              </select>
            ) : null}
          </div>
          {activePreset ? <p className="battery-source">{activePreset.sourceNote}</p> : null}
          {range("sleepCurrentUa", "Sleep current")}
          {range("sleepDurationSec", "Sleep time")}
        </section>

        <section className="tool-phase-group" aria-labelledby="phase-active">
          <h2 id="phase-active" className="tool-phase-heading">Awake, reading sensors</h2>
          {range("activeCurrentMa", "Current")}
          {range("activeDurationMs", "Time", { step: 10 })}
        </section>

        <section className="tool-phase-group" aria-labelledby="phase-wifi">
          <h2 id="phase-wifi" className="tool-phase-heading">
            <label className="battery-wifi">
              <input type="checkbox" name="wifiEnabled" checked={inputs.wifiEnabled} onChange={handleChange} />
              Wi-Fi
            </label>
          </h2>
          {range("wifiCurrentMa", "Current", { disabled: !inputs.wifiEnabled })}
          {range("wifiDurationMs", "Time", { step: 10, disabled: !inputs.wifiEnabled })}
        </section>
      </div>

      <div className="tool-results battery-results" aria-live="polite" aria-atomic="true">
        {!results.ok ? (
          <div className="tool-result-card">
            <span className="hud-card-label">I can&rsquo;t calculate this</span>
            <p>The battery capacity and the cycle time must both be more than zero.</p>
          </div>
        ) : (
          <>
            <ToolResultCard label="The battery lasts" value={formatBatteryLife(results.totalDays as number).primary}>
              <p>About {formatBatteryLife(results.totalDays as number).secondary}</p>
            </ToolResultCard>
            <ToolResultCard label="Average current" value={(results.averageCurrentMa as number).toFixed(2)} unit="mA" />
            <ToolResultCard label="Wakes up per day" value={Math.round(results.cyclesPerDay as number).toLocaleString()} />
            <ToolResultCard label="Time awake" value={(results.activeTimePercent as number).toFixed(2)} unit="%" />

            <div className="tool-result-card battery-share">
              <span className="hud-card-label">Where the energy goes in one cycle ({(results.cycleConsumptionMah as number).toPrecision(3)} mAh)</span>
              <div className="battery-bar">
                {shares.map((part) => <span key={part.name} data-part={part.name} style={{ width: `${part.percent}%` }} />)}
              </div>
              <ul>
                {shares.map((part) => <li key={part.name} data-part={part.name}>{part.label} <strong>{part.percent.toFixed(1)}%</strong></li>)}
              </ul>
              <p>{advice}</p>
            </div>

            <details className="tool-result-card battery-math">
              <summary>Show the math</summary>
              <ol>
                <li>
                  Usable capacity: {inputs.capacityMah} mAh &times; {inputs.usableCapacityPercent}% ={" "}
                  {effectiveCapacityMah.toFixed(0)} mAh
                </li>
                <li>
                  Active phase draw: {inputs.activeCurrentMa} mA &times; {(inputs.activeDurationMs / 1000).toFixed(2)}s ={" "}
                  {(results.phaseConsumptionMah as any).active.toPrecision(3)} mAh
                </li>
                {inputs.wifiEnabled ? (
                  <li>
                    Wi-Fi phase draw: {inputs.wifiCurrentMa} mA &times; {(inputs.wifiDurationMs / 1000).toFixed(2)}s ={" "}
                    {(results.phaseConsumptionMah as any).wifi.toPrecision(3)} mAh
                  </li>
                ) : null}
                <li>
                  Sleep phase draw: {(inputs.sleepCurrentUa / 1000).toFixed(4)} mA &times; {inputs.sleepDurationSec}s ={" "}
                  {(results.phaseConsumptionMah as any).sleep.toPrecision(3)} mAh
                </li>
                <li>
                  Total per cycle: {(results.cycleConsumptionMah as number).toPrecision(3)} mAh over{" "}
                  {(results.cycleDurationSec as number).toFixed(1)}s
                </li>
                <li>
                  Cycles until exhausted: {effectiveCapacityMah.toFixed(0)} mAh &divide;{" "}
                  {(results.cycleConsumptionMah as number).toPrecision(3)} mAh ={" "}
                  {Math.round(effectiveCapacityMah / (results.cycleConsumptionMah as number)).toLocaleString()} cycles
                </li>
                <li>
                  Total runtime: cycles &times; cycle length &divide; 3600 = {(results.totalHours as number).toFixed(1)} hours
                </li>
              </ol>
            </details>
            <p className="battery-note">This is an estimate, not a measurement. A real battery also loses energy in the regulator, with age, in the cold and in weak Wi-Fi.</p>
          </>
        )}
      </div>
    </ToolShell>
  );
}
