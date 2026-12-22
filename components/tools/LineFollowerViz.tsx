"use client";
import React, { useCallback, useEffect, useRef } from "react";
import type * as THREE from "three";
import { ModelViewer } from "@/components/model3d/ModelViewer";
import type { CarView, TrackScene } from "@/components/model3d/pidScenes";
import { createLineFollowerEngine, calculateLineFollowerMetrics, trackPoints } from "@/lib/tools/line-follower-physics";
import { HistoryChart, type HistoryChartHandle } from "./HistoryChart";
import type { CarDesign } from "./LineFollowerSetup";

export type LineMetrics = { averageAbsError: number; maxAbsError: number; bestLap: number | null; lost: number };

interface LineFollowerVizProps {
  kp: number;
  ki: number;
  kd: number;
  speed: number;
  car: CarDesign;
  track: string;
  view: CarView;
  /** The user's own model, already fitted to the car, or null. */
  custom: THREE.Object3D | null;
  isRunning: boolean;
  onMetricsUpdate: (metrics: LineMetrics) => void;
  resetTrigger: number;
}

const FIXED_STEP_SEC = 1 / 120;
const MAX_FRAME_SEC = 0.1;
const HISTORY_INTERVAL_SEC = 1 / 30;
const NONE: { id: string; text: string }[] = [];

export function LineFollowerViz({ kp, ki, kd, speed, car, track, view, custom, isRunning, onMetricsUpdate, resetTrigger }: LineFollowerVizProps) {
  const scene = useRef<TrackScene | null>(null);
  const chart = useRef<HistoryChartHandle>(null);
  const strip = useRef<HTMLDivElement>(null);
  const engineRef = useRef(createLineFollowerEngine());
  const points = useRef(trackPoints(track));
  const latest = useRef({ car, track, view, custom });
  latest.current = { car, track, view, custom };

  const load = useCallback(async () => {
    const { buildTrack } = await import("@/components/model3d/pidScenes");
    const built = await buildTrack();
    const now = latest.current;
    built.setTrack(points.current as [number, number][]);
    built.setCar(now.car);
    built.setCustom(now.custom);
    built.setView(now.view);
    scene.current = built;
    return built;
  }, []);

  // A new track or a new car puts the car back on the start.
  useEffect(() => {
    points.current = trackPoints(track);
    scene.current?.setTrack(points.current as [number, number][]);
  }, [track]);
  useEffect(() => { scene.current?.setCar(car); }, [car]);
  useEffect(() => { scene.current?.setCustom(custom); }, [custom]);
  useEffect(() => { scene.current?.setView(view); }, [view]);
  useEffect(() => {
    engineRef.current.reset(points.current, latest.current.car);
    onMetricsUpdate({ averageAbsError: 0, maxAbsError: 0, bestLap: null, lost: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetTrigger, track, car.sensors, car.sensorAhead]);

  // One cell per sensor, lit when it sees the line, like the LEDs on a real sensor board.
  useEffect(() => {
    const host = strip.current;
    if (!host) return;
    host.replaceChildren(...Array.from({ length: car.sensors }, () => document.createElement("i")));
  }, [car.sensors]);

  useEffect(() => {
    let raf: number;
    let previousTimestampMs: number | null = null;
    let accumulatorSec = 0;
    let lastHistoryTime = -1;
    let lastMetricsUpdate = 0;

    const tick = (timestampMs: number) => {
      if (previousTimestampMs === null) previousTimestampMs = timestampMs;
      const frameSec = Math.min((timestampMs - previousTimestampMs) / 1000, MAX_FRAME_SEC);
      previousTimestampMs = timestampMs;
      if (isRunning) accumulatorSec += frameSec;

      let ranPhysics = false;
      while (accumulatorSec >= FIXED_STEP_SEC && isRunning) {
        const stepResult = engineRef.current.step({ dt: FIXED_STEP_SEC, points: points.current, car, kp, ki, kd, speed });
        accumulatorSec -= FIXED_STEP_SEC;
        ranPhysics = true;
        if (stepResult.timeSec - lastHistoryTime >= HISTORY_INTERVAL_SEC || stepResult.timeSec < lastHistoryTime) {
          engineRef.current.pushHistory({ t: stepResult.timeSec, error: stepResult.error });
          lastHistoryTime = stepResult.timeSec;
        }
      }

      if (ranPhysics || !isRunning) {
        const state = engineRef.current.getState();
        scene.current?.place(state.x, state.y, state.heading, state.seen);
        chart.current?.draw((state.history as { t: number; error: number }[]).map((point) => ({ t: point.t, value: point.error })), 0);
        const cells = strip.current?.children;
        if (cells) for (let i = 0; i < cells.length; i += 1) {
          const cell = cells[i] as HTMLElement;
          cell.style.setProperty("--level", String(state.readings[i] ?? 0));
          cell.toggleAttribute("data-on", !!state.seen[i]);
        }
        if (timestampMs - lastMetricsUpdate > 250) {
          onMetricsUpdate(calculateLineFollowerMetrics(state));
          lastMetricsUpdate = timestampMs;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    const handleVis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else {
        previousTimestampMs = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", handleVis);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", handleVis);
    };
  }, [isRunning, kp, ki, kd, speed, car, onMetricsUpdate]);

  return (
    <div className="pid-scene pid-scene-track">
      <div className="pid-view" role="img" aria-label="A line following car on a printed track, seen from a camera that follows it.">
        <ModelViewer load={load} labels={NONE} open={0} />
        <div className="lf-strip" ref={strip} aria-hidden="true" title="What each sensor sees: lit = on the line" />
      </div>
      <HistoryChart ref={chart} title="Sensor bar to line, mm" min={0} max={40} unit="" label="Distance between the sensor bar and the line over the last ten seconds" />
    </div>
  );
}
