"use client";
import React, { useEffect, useRef, useState } from "react";
import type * as THREE from "three";
import { ToolRange } from "./ToolRange";
import { CAR_PRESETS, TRACKS } from "@/lib/tools/line-follower-physics";
import { CAR_VIEWS, type CarSpec, type CarView } from "@/components/model3d/pidScenes";
import type { ModelFit } from "@/components/model3d/loadCarModel";

/** Everything the physics and the 3D car need. Lengths in mm, speed mm/s, lag in seconds. */
export interface CarDesign extends CarSpec {
  spot: number; maxSpeed: number; lag: number; skid: number; sensitivity: number;
}
export type PresetKey = keyof typeof CAR_PRESETS | "custom";
const SENSOR_COUNTS = Object.fromEntries(Array.from({ length: 16 }, (_, i) => [String(i + 1), `${i + 1} sensor${i ? "s" : ""}`]));

export function designFrom(key: keyof typeof CAR_PRESETS): CarDesign {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { label, note, gains, ...design } = CAR_PRESETS[key];
  return design as CarDesign;
}

interface Props {
  preset: PresetKey;
  design: CarDesign;
  track: string;
  view: CarView;
  onPreset: (key: keyof typeof CAR_PRESETS) => void;
  onDesign: (design: CarDesign, keepPreset?: boolean) => void;
  onTrack: (track: string) => void;
  onView: (view: CarView) => void;
  onCustom: (object: THREE.Object3D | null) => void;
}

const select = (id: string, label: string, value: string, options: Record<string, string>, onChange: (value: string) => void, hint?: string) => (
  <div className="lf-pick" title={hint}>
    <label htmlFor={id}>{label}</label>
    <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
      {Object.entries(options).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
    </select>
  </div>
);

export function LineFollowerSetup({ preset, design, track, view, onPreset, onDesign, onTrack, onView, onCustom }: Props) {
  const [raw, setRaw] = useState<THREE.Object3D | null>(null);
  const [fileName, setFileName] = useState("");
  const [fit, setFit] = useState<ModelFit>({ unit: "mm", upZ: false, turns: 0 });
  const [size, setSize] = useState("");
  const [problem, setProblem] = useState("");
  const opener = useRef<HTMLInputElement>(null);

  // The fitted copy follows the unit, up axis, turn and the car's body centre.
  useEffect(() => {
    if (!raw) { onCustom(null); setSize(""); return; }
    let live = true;
    import("@/components/model3d/loadCarModel").then(({ fitCarModel, modelSize }) => {
      if (!live) return;
      const fitted = fitCarModel(raw, fit, -design.wheelX / 1000);
      const s = modelSize(fitted);
      setSize(`${s.length} x ${s.width} x ${s.height} mm`);
      onCustom(fitted);
    });
    return () => { live = false; };
  }, [raw, fit, design.wheelX, onCustom]);

  const change = (name: keyof CarDesign, keepPreset = false) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = event.target.value;
    onDesign({ ...design, [name]: name === "body" ? value : Number(value) }, keepPreset);
  };
  const range = (name: keyof CarDesign, label: string, min: number, max: number, step: number, unit?: string, keepPreset = false) => (
    <ToolRange id={`lf-${name}`} name={name} label={label} unit={unit} min={min} max={max} step={step} value={design[name] as number} onChange={change(name, keepPreset)} />
  );

  const loadModel = async (file: File | undefined) => {
    if (!file) return;
    setProblem("");
    try {
      const { readCarFile, defaultUnit } = await import("@/components/model3d/loadCarModel");
      const object = await readCarFile(file);
      setFit({ unit: defaultUnit(file.name), upZ: false, turns: 0 });
      setFileName(file.name);
      setRaw(object);
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "This file could not be read.");
    }
  };

  const saveDesign = () => {
    const blob = new Blob([JSON.stringify({ kind: "eng-asl line follower", version: 1, design }, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "my-line-follower.json";
    link.click();
    URL.revokeObjectURL(link.href);
  };
  const openDesign = async (file: File | undefined) => {
    if (!file) return;
    try {
      const saved = JSON.parse(await file.text());
      const next = { ...design, ...(saved.design ?? saved) };
      if (typeof next.sensors !== "number" || typeof next.wheelTrack !== "number") throw new Error();
      next.sensors = Math.round(Math.min(16, Math.max(1, next.sensors)));
      onDesign(next);
      setProblem("");
    } catch {
      setProblem("That file is not a saved car design.");
    }
  };

  const presets = Object.fromEntries([...Object.entries(CAR_PRESETS).map(([key, value]) => [key, value.label]), ["custom", "Your own design"]]);
  const note = preset === "custom" ? "Your own sizes. Change them below, or start from a kit and change one thing at a time." : CAR_PRESETS[preset].note;

  return (
    <div className="lf-setup">
      {/* One screen: four choices in a 2 x 2 grid, the kit's description as a tooltip */}
      <div className="lf-picks lf-picks-2">
        {select("lf-car", "Car", preset, presets, (key) => (key === "custom" ? onDesign(design) : onPreset(key as keyof typeof CAR_PRESETS)), note)}
        {select("lf-track", "Track", track, TRACKS, onTrack)}
        {select("lf-sensors", "Sensors", String(design.sensors), SENSOR_COUNTS, (value) => onDesign({ ...design, sensors: Number(value) }, true), "How many light sensors on the bar")}
        {select("lf-view", "Camera", view, CAR_VIEWS, (key) => onView(key as CarView))}
      </div>
      {range("sensitivity", "Sensitivity", 5, 99, 1, "%", true)}

      <details className="lf-build" open={preset === "custom" || undefined}>
        <summary>Build your own car</summary>
        <p className="lf-note">{note}</p>
        {range("pitch", "Sensor spacing", 4, 40, 0.5, "mm")}
        {range("sensorAhead", "Sensors ahead", 20, 250, 1, "mm")}
        {range("wheelTrack", "Wheel track", 50, 300, 1, "mm")}
        {range("wheelDiameter", "Wheel size", 20, 100, 1, "mm")}
        {range("maxSpeed", "Top speed", 100, 3000, 10, "mm/s")}
        {range("lag", "Motor lag", 0.02, 0.4, 0.01, "s")}
        {range("length", "Body length", 60, 320, 1, "mm")}
        {range("width", "Body width", 60, 250, 1, "mm")}
        <div className="lf-picks">
          {select("lf-body", "Body", design.body, { plate: "Acrylic plate", round: "Round PCB", arrow: "Pointed PCB" }, (value) => onDesign({ ...design, body: value as CarDesign["body"] }))}
          {select("lf-wheels", "Wheels", String(design.wheels), { 2: "2 and a caster", 4: "4, skid steering" }, (value) => onDesign({ ...design, wheels: Number(value), skid: Number(value) === 4 ? 1.6 : 1, wheelX: Number(value) === 4 ? 0 : design.wheelX }))}
        </div>

        <div className="lf-file">
          <label className="button" htmlFor="lf-model">Your 3D model (.stl, .glb)</label>
          <input id="lf-model" type="file" accept=".stl,.glb" onChange={(event) => loadModel(event.target.files?.[0])} />
          {raw ? <button type="button" className="button" onClick={() => { setRaw(null); setFileName(""); }}>Remove</button> : null}
        </div>
        {raw ? (
          <div className="lf-picks">
            {select("lf-unit", "Units", fit.unit, { mm: "mm", cm: "cm", m: "m", in: "inch" }, (value) => setFit({ ...fit, unit: value as ModelFit["unit"] }))}
            {select("lf-up", "Up is", fit.upZ ? "z" : "y", { y: "Y (SolidWorks)", z: "Z" }, (value) => setFit({ ...fit, upZ: value === "z" }))}
            <button type="button" className="button" onClick={() => setFit({ ...fit, turns: fit.turns + 1 })}>Turn 90°</button>
          </div>
        ) : null}
        <p className="lf-note">
          {raw ? `${fileName}: ${size}. Turn it until its front points the way the car drives; the red dots are where the simulator reads the line.`
            : "Export your assembly from SolidWorks as STL or GLB. It stays in your browser; nothing is uploaded."}
        </p>
        <div className="lf-file">
          <button type="button" className="button" onClick={saveDesign}>Save design</button>
          <button type="button" className="button" onClick={() => opener.current?.click()}>Open design</button>
          <input ref={opener} type="file" accept=".json" hidden onChange={(event) => openDesign(event.target.files?.[0])} />
        </div>
      </details>
      {problem ? <p className="tool-input-notice lf-problem" role="alert">{problem}</p> : null}
    </div>
  );
}
