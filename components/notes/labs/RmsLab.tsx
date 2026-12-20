"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ModelViewer } from "@/components/model3d/ModelViewer";
import type { HeatPairModel } from "@/components/model3d/heatPair";
import MathEquation from "@/components/tools/design/MathEquation";
import { ToolRange } from "@/components/tools/ToolRange";
import { WaveChart } from "./WaveChart";
import { WAVES, type Shape } from "./waves";
import styles from "./NoteLab.module.css";

const STEPS = ["Peak, average, RMS", "Average", "Why √2?", "Same heat"];
const MAX = 20;
const OHMS = 100;
const NONE: { id: string; text: string }[] = [];
const short = (value: number) => String(Number(value.toPrecision(3)));
const near = (value: number, goal: number) => Math.abs(value / goal - 1) < 0.02;
const limit = (text: string) => Math.min(MAX, Math.max(0, Number(text) || 0));

function Values({ items }: { items: [string, string][] }) {
  return <dl className={styles.values}>{items.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>;
}

function Task({ done, why, children }: { done: boolean; why: string; children: React.ReactNode }) {
  return <p className={styles.task} data-done={done || undefined} aria-live="polite">{done ? `Correct. ${why}` : <>Exercise: {children}</>}</p>;
}

function Shapes({ list, value, onPick }: { list: Shape[]; value: Shape; onPick: (shape: Shape) => void }) {
  return (
    <div className={styles.shapes} role="group" aria-label="Wave shape">
      {list.map((shape) => <button key={shape} type="button" aria-pressed={shape === value} onClick={() => onPick(shape)}>{WAVES[shape].name}</button>)}
    </div>
  );
}

/** Moves a 0 to 1 value smoothly, or at once when the visitor asked for less motion. */
function useLevel() {
  const [level, setLevel] = useState(0);
  const frame = useRef(0);
  const stop = () => cancelAnimationFrame(frame.current);
  useEffect(() => stop, []);
  const set = (value: number) => { stop(); setLevel(value); };
  const go = (to: number) => {
    stop();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setLevel(to);
    const from = level;
    const start = performance.now();
    const move = (now: number) => {
      const t = Math.min(1, (now - start) / 1400);
      setLevel(from + (to - from) * t * t * (3 - 2 * t));
      if (t < 1) frame.current = requestAnimationFrame(move);
    };
    frame.current = requestAnimationFrame(move);
  };
  return { level, set, go };
}

function LevelControl({ level, set, go }: ReturnType<typeof useLevel>) {
  return (
    <div className={styles.levelControl}>
      <button type="button" className={styles.action} onClick={() => go(level > 0.5 ? 0 : 1)}>{level > 0.5 ? "Back to the wave" : "Flatten the area"}</button>
      <input type="range" className="tool-slider" aria-label="How flat the area is" min={0} max={1} step={0.01} value={level} onChange={(event) => set(Number(event.target.value))} />
    </div>
  );
}

function HeatView({ ac, dc }: { ac: number; dc: number }) {
  const model = useRef<HeatPairModel | null>(null);
  const latest = useRef([ac, dc] as const);
  useEffect(() => {
    latest.current = [ac, dc];
    model.current?.setHeat(ac, dc);
  }, [ac, dc]);
  const load = useCallback(async () => {
    const { buildHeatPair } = await import("@/components/model3d/heatPair");
    const next = await buildHeatPair();
    next.setHeat(...latest.current);
    model.current = next;
    return next;
  }, []);
  return (
    <div className={styles.heat}>
      <div><ModelViewer load={load} labels={NONE} open={0} fallback={<p className={styles.loading}>Loading the resistors.</p>} /></div>
      <p className={styles.heatNames}><span>AC</span><span>DC</span></p>
    </div>
  );
}

export function RmsLab() {
  const [step, setStep] = useState(0);
  const [peak, setPeak] = useState(10);
  const [shape, setShape] = useState<Shape>("sine");
  const [cut, setCut] = useState<Shape>("half");
  const [dc, setDc] = useState(4);
  const flat = useLevel();

  const open = (index: number) => { flat.set(0); setStep(index); };
  const rms = peak / Math.SQRT2;
  const wave = WAVES[shape];
  const part = WAVES[cut];
  const mean = part.mean * peak;
  const acPower = (rms * rms) / OHMS;
  const dcPower = (dc * dc) / OHMS;
  const gap = acPower ? dcPower / acPower - 1 : dcPower;
  const same = Math.abs(gap) < 0.02;
  const glow = (power: number) => (peak ? Math.min(1, power / ((peak * peak) / OHMS)) : Math.min(1, power));
  const peakSlider = <ToolRange id="lab-peak" name="peak" label="Peak voltage" unit="V" min={0} max={MAX} step={0.5} value={peak} onChange={(event) => setPeak(limit(event.target.value))} />;

  return (
    <section className={styles.lab} aria-label="RMS exercises">
      <div className={styles.steps}>
        {STEPS.map((name, index) => <button key={name} type="button" aria-current={index === step ? "step" : undefined} onClick={() => open(index)}><b>{index + 1}</b>{name}</button>)}
      </div>

      <div className={styles.body}>
        <div className={styles.view}>
          {step === 0 && <WaveChart cycles={2} peak={peak} unit="V" at={(phase) => peak * wave.at(phase)} label={`${wave.name} wave with a peak of ${short(peak)} V`}
            lines={[{ name: "RMS", value: wave.rms * peak, tone: "rms" }, { name: "Average", value: wave.mean * peak, tone: "mean" }]} />}
          {step === 1 && <WaveChart cycles={1} peak={peak} unit="V" at={(phase) => (1 - flat.level) * peak * part.at(phase) + flat.level * mean} label={`Area under one cycle of a ${part.name.toLowerCase()} wave, and its average`}
            lines={[{ name: "Average", value: mean, tone: "mean" }]} />}
          {step === 2 && <WaveChart cycles={1} positive peak={peak * peak} unit="V²" at={(phase) => peak * peak * ((1 - flat.level) * Math.sin(phase) ** 2 + flat.level / 2)} label="The sine wave squared, and its average"
            lines={[{ name: "Average", value: (peak * peak) / 2, tone: "mean" }]} />}
          {step === 3 && <HeatView ac={glow(acPower)} dc={glow(dcPower)} />}
        </div>

        <div className={styles.panel} key={step}>
          {step === 0 && <>
            <p>The peak is the highest point. The average counts the part below zero as negative. RMS is the DC voltage that gives the same heat.</p>
            <Shapes list={["sine", "half", "triangle", "square"]} value={shape} onPick={setShape} />
            {peakSlider}
            <Values items={[["Peak", `${short(peak)} V`], ["Average", `${short(wave.mean * peak)} V`], ["RMS", `${short(wave.rms * peak)} V`], ["Peak ÷ RMS", wave.ratio]]} />
            <Task done={shape === "square" && near(peak, 5)} why="The RMS of a square wave is equal to its peak.">make a square wave with an RMS of 5 V.</Task>
          </>}
          {step === 1 && <>
            <p>The average is the area divided by the length of the cycle. Flatten the area and its height is the average.</p>
            <Shapes list={["half", "sine"]} value={cut} onPick={(next) => { flat.set(0); setCut(next); }} />
            <LevelControl {...flat} />
            {peakSlider}
            <MathEquation tex={cut === "half" ? `V_{\\mathrm{avg}}=\\frac{V_p}{\\pi}=\\frac{${short(peak)}}{\\pi}=${short(mean)}\\,\\mathrm{V}` : "V_{\\mathrm{avg}}=0"} />
            {cut === "sine" && <p>The area above zero and the area below it are equal, so they cancel.</p>}
            <Task done={cut === "half" && near(mean, 5)} why="Peak = average × π.">find the half-wave peak that gives an average of about 5 V.</Task>
          </>}
          {step === 2 && <>
            <p>Square the wave and nothing stays below zero. Flatten it: the tops fill the gaps, and it settles at exactly half the height. The square root of that is the RMS.</p>
            <LevelControl {...flat} />
            {peakSlider}
            <MathEquation tex={`V_{\\mathrm{RMS}}=\\sqrt{\\frac{V_p^2}{2}}=\\frac{V_p}{\\sqrt2}=${short(rms)}\\,\\mathrm{V}`} />
            <Task done={near(rms, 12)} why="Peak = RMS × √2.">find the peak of a sine wave with an RMS of about 12 V.</Task>
          </>}
          {step === 3 && <>
            <p>Two equal {OHMS} Ω resistors. The left one is on an AC sine wave. Change the DC until both give the same heat.</p>
            {peakSlider}
            <ToolRange id="lab-dc" name="dc" label="DC voltage" unit="V" min={0} max={MAX} step={0.1} value={dc} onChange={(event) => setDc(limit(event.target.value))} />
            <Values items={[["AC heat", `${short(acPower)} W`], ["DC heat", `${short(dcPower)} W`]]} />
            <p className={styles.task} data-done={same || undefined} aria-live="polite">{same ? `Same heat. ${short(rms)} V is the RMS of this wave.` : gap < 0 ? "The DC resistor is colder. Raise the DC." : "The DC resistor is hotter. Lower the DC."}</p>
            <button type="button" className={styles.action} disabled={same} onClick={() => setDc(Number(rms.toFixed(2)))}>Show me the answer</button>
          </>}
        </div>
      </div>
    </section>
  );
}
