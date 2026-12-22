"use client";

import React, { useState, useCallback, useMemo } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { ToolRange } from "@/components/tools/ToolRange";
import { DroneAltitudeViz } from "@/components/tools/DroneAltitudeViz";
import { LineFollowerViz, type LineMetrics } from "@/components/tools/LineFollowerViz";
import { LineFollowerSetup, designFrom, type CarDesign, type PresetKey } from "@/components/tools/LineFollowerSetup";
import { CAR_PRESETS } from "@/lib/tools/line-follower-physics";
import { DRONE_VIEWS, type CarView, type DroneView } from "@/components/model3d/pidScenes";
import type * as THREE from "three";
import { ToolResultCard } from "@/components/tools/ToolResultCard";

type Vehicle = "drone" | "car";

interface Lesson {
  id: string;
  label: string;
  title: string;
  blurb: string;
  vehicle: Vehicle;
  vehicleLocked: boolean;
  lockedGains: { ki?: number; kd?: number };
  /** Where the lesson starts, so the effect it talks about is visible at once. */
  startGains?: { kp: number; ki: number; kd: number };
}

const LESSONS: Lesson[] = [
  {
    id: "p-only",
    label: "1. P only",
    title: "Proportional only",
    blurb:
      "Kp pushes the drone up by how far it is from the target. More Kp climbs faster, but gravity keeps pulling, so the drone stops a little below the gold line.",
    vehicle: "drone",
    vehicleLocked: true,
    lockedGains: { ki: 0, kd: 0 },
    startGains: { kp: 2, ki: 0, kd: 0 }
  },
  {
    id: "add-integral",
    label: "2. Add I",
    title: "Adding integral",
    blurb:
      "Ki adds up the error that stays over time and pushes until it is gone. Now the drone reaches the line, but it can go past it first.",
    vehicle: "drone",
    vehicleLocked: true,
    lockedGains: { kd: 0 },
    startGains: { kp: 2, ki: 0.5, kd: 0 }
  },
  {
    id: "add-derivative",
    title: "Adding derivative",
    label: "3. Add D",
    blurb:
      "Kd looks at how fast the height changes and works like a brake. Raise it and the drone stops going past the line.",
    vehicle: "drone",
    vehicleLocked: true,
    lockedGains: {},
    startGains: { kp: 2, ki: 0.5, kd: 1 }
  },
  {
    id: "line-follower",
    title: "A different kind of system",
    label: "4. Line follower",
    blurb:
      "Same controller, new job: steer a car with a bar of light sensors. Low Kp goes wide in the turns, too much Kd makes the motors chatter. Change the car, the sensors and the track, or build your own.",
    vehicle: "car",
    vehicleLocked: true,
    lockedGains: {}
  },
  {
    id: "free",
    title: "Free tuning",
    label: "5. Your turn",
    blurb:
      "Nothing is locked. Try to reach the line faster than lesson 3 and keep the overshoot under 5%.",
    vehicle: "drone",
    vehicleLocked: false,
    lockedGains: {}
  }
];

export default function PidSimulatorPage() {
  const [lessonId, setLessonId] = useState(LESSONS[0].id);
  const [droneParams, setDroneParams] = useState({
    kp: 2,
    ki: 0,
    kd: 0,
    target: 70,
    mass: 1,
    damping: 0.8
  });
  const [carParams, setCarParams] = useState({ ...CAR_PRESETS.kit2wd.gains });
  const [carPreset, setCarPreset] = useState<PresetKey>("kit2wd");
  const [carDesign, setCarDesign] = useState<CarDesign>(() => designFrom("kit2wd"));
  const [track, setTrack] = useState("oval");
  const [carView, setCarView] = useState<CarView>("follow");
  const [droneView, setDroneView] = useState<DroneView>("classic");
  const [customCar, setCustomCar] = useState<THREE.Object3D | null>(null);
  const [freeVehicle, setFreeVehicle] = useState<Vehicle>("drone");

  const [isRunning, setIsRunning] = useState(true);
  const [resetTrigger, setResetTrigger] = useState(0);

  const [droneMetrics, setDroneMetrics] = useState({
    overshoot: 0,
    steadyStateError: 0,
    settlingTime: null as number | null
  });
  const [carMetrics, setCarMetrics] = useState<LineMetrics>({ averageAbsError: 0, maxAbsError: 0, bestLap: null, lost: 0 });

  const lesson = useMemo(
    () => LESSONS.find((item) => item.id === lessonId) || LESSONS[0],
    [lessonId]
  );
  const vehicle = lesson.vehicleLocked ? lesson.vehicle : freeVehicle;

  const handleDroneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDroneParams({ ...droneParams, [e.target.name]: Number(e.target.value) });
  };
  const handleCarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCarParams({ ...carParams, [e.target.name]: Number(e.target.value) });
  };

  const handleDroneMetricsUpdate = useCallback((newMetrics: any) => {
    setDroneMetrics(newMetrics);
  }, []);
  const handleCarMetricsUpdate = useCallback((newMetrics: LineMetrics) => {
    setCarMetrics(newMetrics);
  }, []);
  const choosePreset = (key: keyof typeof CAR_PRESETS) => {
    setCarPreset(key);
    setCarDesign(designFrom(key));
    setCarParams({ ...CAR_PRESETS[key].gains });
  };
  const changeDesign = (design: CarDesign, keepPreset = false) => {
    setCarDesign(design);
    if (!keepPreset) setCarPreset("custom");
  };

  const handleReset = () => {
    setResetTrigger((prev) => prev + 1);
  };

  const selectLesson = (nextLessonId: string) => {
    const nextLesson = LESSONS.find((item) => item.id === nextLessonId);
    if (!nextLesson) return;
    setLessonId(nextLessonId);
    if (nextLesson.vehicle === "drone") {
      setDroneParams((prev) => ({
        ...prev,
        ...nextLesson.startGains
      }));
    }
    setResetTrigger((prev) => prev + 1);
  };

  const kiLocked = typeof lesson.lockedGains.ki === "number";
  const kdLocked = typeof lesson.lockedGains.kd === "number";

  const droneRange = (name: keyof typeof droneParams, label: string, min: number, max: number, step: number, unit?: string, disabled = false) => (
    <ToolRange id={name} name={name} label={label} unit={unit} min={min} max={max} step={step} value={droneParams[name]} disabled={disabled} onChange={handleDroneChange} />
  );
  const carRange = (name: keyof typeof carParams, label: string, max: number, step: number, min = 0) => (
    <ToolRange id={`car-${name}`} name={name} label={label} min={min} max={max} step={step} value={carParams[name]} onChange={handleCarChange} />
  );

  return (
    <ToolShell
      slug="pid-simulator"
      title="PID Simulator"
      description="Change Kp, Ki and Kd and watch what a drone and a line follower do with them."
    >
      <div className="pid-lesson">
        <div role="tablist" aria-label="PID lessons" className="pid-tabs">
          {LESSONS.map((item) => (
            <button key={item.id} type="button" role="tab" aria-selected={lesson.id === item.id} onClick={() => selectLesson(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
        <p>{lesson.blurb}</p>
      </div>

      <div className="tool-controls pid-simulator">
        {!lesson.vehicleLocked ? (
          <div className="battery-chip">
            <label htmlFor="freeVehicle">Vehicle</label>
            <select
              id="freeVehicle"
              value={freeVehicle}
              onChange={(event) => {
                setFreeVehicle(event.target.value as Vehicle);
                setResetTrigger((previous) => previous + 1);
              }}
            >
              <option value="drone">Drone, hold a height</option>
              <option value="car">Car, follow a line</option>
            </select>
          </div>
        ) : null}

        {vehicle === "drone" ? (
          <>
            {droneRange("kp", "Kp, push", 0, 10, 0.01)}
            {droneRange("ki", kiLocked ? "Ki, off here" : "Ki, memory", 0, 2, 0.001, undefined, kiLocked)}
            {droneRange("kd", kdLocked ? "Kd, off here" : "Kd, brake", 0, 5, 0.01, undefined, kdLocked)}
            {droneRange("target", "Target height", 10, 90, 1, "%")}
            {droneRange("mass", "Drone mass", 0.5, 5, 0.1, "kg")}
            {droneRange("damping", "Air drag", 0, 5, 0.05)}
            <div className="lf-picks">
              <div className="lf-pick">
                <label htmlFor="droneView">Camera</label>
                <select id="droneView" value={droneView} onChange={(event) => setDroneView(event.target.value as DroneView)}>
                  {Object.entries(DRONE_VIEWS).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
                </select>
              </div>
            </div>
          </>
        ) : (
          <>
            {carRange("kp", "Kp, steer", 3, 0.01)}
            {carRange("ki", "Ki, memory", 1, 0.01)}
            {carRange("kd", "Kd, brake", 0.3, 0.005)}
            {carRange("speed", "Speed, % of top", 100, 1, 5)}
            <LineFollowerSetup
              preset={carPreset} design={carDesign} track={track} view={carView}
              onPreset={choosePreset} onDesign={changeDesign} onTrack={setTrack} onView={setCarView} onCustom={setCustomCar}
            />
          </>
        )}

        <div className="pid-actions">
          <button type="button" className="button primary" onClick={() => setIsRunning(!isRunning)}>{isRunning ? "Pause" : "Start"}</button>
          <button type="button" className="button" onClick={handleReset}>Start again</button>
        </div>
      </div>

      <div className="pid-output">
        {vehicle === "drone" ? (
          <DroneAltitudeViz
            kp={droneParams.kp} ki={droneParams.ki} kd={droneParams.kd}
            target={droneParams.target} mass={droneParams.mass} damping={droneParams.damping}
            isRunning={isRunning} view={droneView} resetTrigger={resetTrigger} onMetricsUpdate={handleDroneMetricsUpdate}
          />
        ) : (
          <LineFollowerViz
            kp={carParams.kp} ki={carParams.ki} kd={carParams.kd} speed={carParams.speed}
            car={carDesign} track={track} view={carView} custom={customCar}
            isRunning={isRunning} resetTrigger={resetTrigger} onMetricsUpdate={handleCarMetricsUpdate}
          />
        )}

        <div className="pid-metrics">
          {vehicle === "drone" ? (
            <>
              <ToolResultCard label="Overshoot" value={droneMetrics.overshoot.toFixed(1)} unit="%"><p>How far it went past the target</p></ToolResultCard>
              <ToolResultCard label="Settling time" value={droneMetrics.settlingTime !== null ? droneMetrics.settlingTime.toFixed(2) : "not yet"} unit={droneMetrics.settlingTime !== null ? "s" : ""}><p>When it stays on the target</p></ToolResultCard>
              <ToolResultCard label="Steady-state error" value={droneMetrics.steadyStateError.toFixed(2)} unit="%"><p>What is left to the target</p></ToolResultCard>
            </>
          ) : (
            <>
              <ToolResultCard label="Off the line" value={carMetrics.averageAbsError.toFixed(1)} unit="mm"><p>Average, last second</p></ToolResultCard>
              <ToolResultCard label="Best lap" value={carMetrics.bestLap !== null ? carMetrics.bestLap.toFixed(1) : "not yet"} unit={carMetrics.bestLap !== null ? "s" : ""}><p>Fastest full lap</p></ToolResultCard>
              <ToolResultCard label="Lost the line" value={String(carMetrics.lost)}><p>Times it left the track</p></ToolResultCard>
            </>
          )}
        </div>
      </div>
    </ToolShell>
  );
}
