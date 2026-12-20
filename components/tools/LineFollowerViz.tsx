"use client";
import React, { useCallback, useRef, useEffect } from "react";
import { ModelViewer } from "@/components/model3d/ModelViewer";
import type { TrackScene } from "@/components/model3d/pidScenes";
import { createLineFollowerEngine, calculateLineFollowerMetrics, trackLateralOffset } from "@/lib/tools/line-follower-physics";
import { HistoryChart, type HistoryChartHandle } from "./HistoryChart";

interface LineFollowerVizProps {
  kp: number;
  ki: number;
  kd: number;
  speed: number;
  isRunning: boolean;
  onMetricsUpdate: (metrics: { averageAbsError: number; maxAbsError: number }) => void;
  resetTrigger: number;
}

const FIXED_STEP_SEC = 1 / 120;
const MAX_FRAME_SEC = 0.1;
const HISTORY_INTERVAL_SEC = 1 / 30;
const TRACK_LENGTH = 800;
const NONE: { id: string; text: string }[] = [];

export function LineFollowerViz({ kp, ki, kd, speed, isRunning, onMetricsUpdate, resetTrigger }: LineFollowerVizProps) {
  const scene = useRef<TrackScene | null>(null);
  const chart = useRef<HistoryChartHandle>(null);
  const load = useCallback(async () => {
    const { buildTrack } = await import("@/components/model3d/pidScenes");
    scene.current = await buildTrack((x) => trackLateralOffset(x, TRACK_LENGTH));
    return scene.current;
  }, []);

  const engineRef = useRef(createLineFollowerEngine());
  const simStateRef = useRef({
    lastHistoryTime: 0,
    lastMetricsUpdate: 0
  });

  useEffect(() => {
    engineRef.current.reset();
    simStateRef.current = { lastHistoryTime: 0, lastMetricsUpdate: 0 };
    onMetricsUpdate({ averageAbsError: 0, maxAbsError: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetTrigger]);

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

      let ranPhysics = false;
      while (accumulatorSec >= FIXED_STEP_SEC && isRunning) {
        // step()'s return value carries the transient `error`/`targetY` computed this tick;
        // getState() only persists x/y/heading, so history must be pushed from this, not that.
        const stepResult = engineRef.current.step({ dt: FIXED_STEP_SEC, speed, kp, ki, kd, trackLength: TRACK_LENGTH });
        accumulatorSec -= FIXED_STEP_SEC;
        ranPhysics = true;

        if (stepResult.timeSec - simStateRef.current.lastHistoryTime >= HISTORY_INTERVAL_SEC) {
          engineRef.current.pushHistory({ timeSec: stepResult.timeSec, error: stepResult.error });
          simStateRef.current.lastHistoryTime = stepResult.timeSec;
        }
      }

      if (ranPhysics || !isRunning) {
        const state = engineRef.current.getState();
        scene.current?.place(state.x, state.y, state.heading);
        chart.current?.draw((state.history as { t: number; error: number }[]).map((point) => ({ t: point.t, value: point.error })), 0);

        if (timestampMs - simStateRef.current.lastMetricsUpdate > 200) {
          const metrics = calculateLineFollowerMetrics(engineRef.current.getState());
          onMetricsUpdate(metrics);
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
  }, [isRunning, kp, ki, kd, speed, onMetricsUpdate]);

  return (
    <div className="pid-scene pid-scene-track">
      <div className="pid-view" role="img" aria-label="A small car follows a black line on a table.">
        <ModelViewer load={load} labels={NONE} open={0} />
      </div>
      <HistoryChart ref={chart} title="Distance from the line" min={-40} max={40} unit="" label="Distance between the car and the line over the last ten seconds" />
    </div>
  );
}
