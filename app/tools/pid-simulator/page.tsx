"use client";

import React, { useState, useCallback, useMemo } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { ToolRange } from "@/components/tools/ToolRange";
import { DroneAltitudeViz } from "@/components/tools/DroneAltitudeViz";
import { LineFollowerViz } from "@/components/tools/LineFollowerViz";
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
      "Same controller, different job: it steers a car on a line. Low Kp goes wide in the turns. High Kp without Kd makes the car zigzag.",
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
  const [carParams, setCarParams] = useState({
    kp: 0.09,
    ki: 0.015,
    kd: 0.03,
    speed: 40
  });
  const [freeVehicle, setFreeVehicle] = useState<Vehicle>("drone");

  const [isRunning, setIsRunning] = useState(true);
  const [resetTrigger, setResetTrigger] = useState(0);

  const [droneMetrics, setDroneMetrics] = useState({
    overshoot: 0,
    steadyStateError: 0,
    settlingTime: null as number | null
  });
  const [carMetrics, setCarMetrics] = useState({ averageAbsError: 0, maxAbsError: 0 });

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
  const handleCarMetricsUpdate = useCallback((newMetrics: any) => {
    setCarMetrics(newMetrics);
  }, []);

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
          </>
        ) : (
          <>
            {carRange("kp", "Kp, steer", 0.5, 0.005)}
            {carRange("ki", "Ki, memory", 0.15, 0.001)}
            {carRange("kd", "Kd, brake", 0.3, 0.005)}
            {carRange("speed", "Speed", 80, 1, 10)}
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
            isRunning={isRunning} resetTrigger={resetTrigger} onMetricsUpdate={handleDroneMetricsUpdate}
          />
        ) : (
          <LineFollowerViz
            kp={carParams.kp} ki={carParams.ki} kd={carParams.kd} speed={carParams.speed}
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
              <ToolResultCard label="Average error" value={carMetrics.averageAbsError.toFixed(1)}><p>Distance from the line, last second</p></ToolResultCard>
              <ToolResultCard label="Biggest error" value={carMetrics.maxAbsError.toFixed(1)}><p>The widest moment in the last second</p></ToolResultCard>
            </>
          )}
        </div>
      </div>
    </ToolShell>
  );
}
