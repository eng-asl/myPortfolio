"use client";
import React, { useCallback, useRef, useEffect } from "react";
import { ModelViewer } from "@/components/model3d/ModelViewer";
import type { DroneScene, DroneView } from "@/components/model3d/pidScenes";
import { createPidEngine, calculatePidMetrics } from "@/lib/tools/pid-physics";
import { HistoryChart, type HistoryChartHandle } from "./HistoryChart";

interface DroneAltitudeVizProps {
  kp: number;
  ki: number;
  kd: number;
  target: number;
  mass: number;
  damping: number;
  isRunning: boolean;
  /** Camera: the classic side view, or one of the moving show-off views. */
  view?: DroneView;
  onMetricsUpdate: (metrics: { overshoot: number; steadyStateError: number; settlingTime: number | null }) => void;
  resetTrigger: number;
}

const FIXED_STEP_SEC = 1 / 120;
const MAX_FRAME_SEC = 0.1;
const HISTORY_INTERVAL_SEC = 1 / 30;
const NONE: { id: string; text: string }[] = [];

export function DroneAltitudeViz({ kp, ki, kd, target, mass, damping, isRunning, view = "classic", onMetricsUpdate, resetTrigger }: DroneAltitudeVizProps) {
  const scene = useRef<DroneScene | null>(null);
  const chart = useRef<HistoryChartHandle>(null);
  const load = useCallback(async () => {
    const { buildDrone } = await import("@/components/model3d/pidScenes");
    scene.current = await buildDrone();
    scene.current.setView(viewRef.current);
    return scene.current;
  }, []);
  const viewRef = useRef(view);
  useEffect(() => {
    viewRef.current = view;
    scene.current?.setView(view);
  }, [view]);

  const engineRef = useRef(createPidEngine());
  const simStateRef = useRef({
    travelStartPos: 0,
    currentTarget: target,
    lastHistoryTime: 0,
    settlingTime: null as number | null,
    inToleranceSince: null as number | null,
    lastMetricsUpdate: 0
  });

  useEffect(() => {
    engineRef.current.reset();
    simStateRef.current = {
      travelStartPos: 0,
      currentTarget: target,
      lastHistoryTime: 0,
      settlingTime: null,
      inToleranceSince: null,
      lastMetricsUpdate: 0
    };
    onMetricsUpdate({ overshoot: 0, steadyStateError: 0, settlingTime: null });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetTrigger]);

  useEffect(() => {
    if (target !== simStateRef.current.currentTarget) {
      simStateRef.current.travelStartPos = engineRef.current.getState().position;
      simStateRef.current.currentTarget = target;
      simStateRef.current.settlingTime = null;
      simStateRef.current.inToleranceSince = null;
      engineRef.current.resetPeak();
    }
  }, [target]);

  useEffect(() => {
    let raf: number;
    let previousTimestampMs: number | null = null;
    let accumulatorSec = 0;

    const tick = (timestampMs: number) => {
      if (previousTimestampMs === null) previousTimestampMs = timestampMs;
      const frameSec = Math.min((timestampMs - previousTimestampMs) / 1000, MAX_FRAME_SEC);
      previousTimestampMs = timestampMs;

      const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isRunning || isReducedMotion) accumulatorSec += frameSec;

      let lastForce = 0;
      let ranPhysics = false;
      while (accumulatorSec >= FIXED_STEP_SEC && isRunning) {
        const before = engineRef.current.getState();
        engineRef.current.step({ dt: FIXED_STEP_SEC, mass, damping, target, kp, ki, kd, plant: "drone" });
        const after = engineRef.current.getState();
        lastForce = mass * ((after.velocity - before.velocity) / FIXED_STEP_SEC + 9.8);
        accumulatorSec -= FIXED_STEP_SEC;
        ranPhysics = true;

        const currentState = engineRef.current.getState();
        if (currentState.timeSec - simStateRef.current.lastHistoryTime >= HISTORY_INTERVAL_SEC) {
          engineRef.current.pushHistory({ timeSec: currentState.timeSec, position: currentState.position, target });
          simStateRef.current.lastHistoryTime = currentState.timeSec;
        }

        const travel = Math.abs(target - simStateRef.current.travelStartPos);
        const tolerance = Math.max(0.02 * travel, 0.005);
        if (Math.abs(target - currentState.position) <= tolerance) {
          if (simStateRef.current.inToleranceSince === null) {
            simStateRef.current.inToleranceSince = currentState.timeSec;
          } else if (currentState.timeSec - simStateRef.current.inToleranceSince >= 1.0 && simStateRef.current.settlingTime === null) {
            simStateRef.current.settlingTime = simStateRef.current.inToleranceSince;
          }
        } else {
          simStateRef.current.inToleranceSince = null;
        }
      }

      if (ranPhysics || !isRunning) {
        const state = engineRef.current.getState();
        scene.current?.place(state.position, target, Math.max(0, Math.min(1, (lastForce + 20) / 70)));
        chart.current?.draw((state.history as { t: number; position: number }[]).map((point) => ({ t: point.t, value: point.position })), target);

        if (timestampMs - simStateRef.current.lastMetricsUpdate > 200) {
          const metrics = calculatePidMetrics({ state, target, travelStartPos: simStateRef.current.travelStartPos });
          onMetricsUpdate({
            overshoot: metrics.overshootPercent,
            steadyStateError: metrics.steadyStateError,
            settlingTime: simStateRef.current.settlingTime
          });
          simStateRef.current.lastMetricsUpdate = timestampMs;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    const handleVis = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        previousTimestampMs = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", handleVis);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", handleVis);
    };
  }, [isRunning, kp, ki, kd, target, mass, damping, onMetricsUpdate]);

  return (
    <div className="pid-scene">
      <div className="pid-view" role="img" aria-label="A drone beside a measuring pole. The gold frame is the target height.">
        <ModelViewer load={load} labels={NONE} open={0} />
      </div>
      <HistoryChart ref={chart} title="Height" min={0} max={100} unit="%" label="Height of the drone over the last ten seconds, with the target as a dashed line" />
    </div>
  );
}
