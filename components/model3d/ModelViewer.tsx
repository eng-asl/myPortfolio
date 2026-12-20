"use client";

import { useEffect, useRef, useState } from "react";
import type { Model3D } from "./modelKit";
import type { ModelStage } from "./modelStage";
import styles from "./ModelViewer.module.css";

interface ModelViewerProps {
  /** Must be a stable function: it runs once, when the viewer comes near the screen. */
  load: () => Promise<Model3D>;
  labels: { id: string; text: string }[];
  focus?: string | null;
  /** A number fixes how open the model is; null lets page scrolling open it. */
  open?: number | null;
  onScrollOpen?: (value: number) => void;
  onLabel?: (id: string) => void;
  fallback?: React.ReactNode;
}

export function ModelViewer({ load, labels, focus = null, open = null, onScrollOpen, onLabel, fallback }: ModelViewerProps) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<ModelStage | null>(null);
  const marks = useRef(new Map<string, HTMLElement>());
  const latest = useRef({ open, focus, onScrollOpen });
  const [state, setState] = useState<"waiting" | "ready" | "failed">("waiting");

  useEffect(() => {
    latest.current = { open, focus, onScrollOpen };
    stage.current?.setFocus(focus);
    if (open !== null) stage.current?.setOpen(open);
  }, [open, focus, onScrollOpen]);

  useEffect(() => {
    const frame = host.current;
    const surface = canvas.current;
    if (!frame || !surface) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const listeners = new AbortController();

    const follow = () => {
      if (latest.current.open !== null) return;
      // Closed while the viewer rises into view, fully open once it is centred.
      const { top, height } = frame.getBoundingClientRect();
      const centre = (top + height / 2) / window.innerHeight;
      const value = still ? 1 : Math.min(1, Math.max(0, (0.98 - centre) / 0.42));
      stage.current?.setOpen(value);
      latest.current.onScrollOpen?.(value);
    };

    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      Promise.all([import("./modelStage"), load()])
        .then(([{ startStage }, model]) => {
          if (listeners.signal.aborted) return;
          stage.current = startStage(surface, model, marks.current, still);
          stage.current.setFocus(latest.current.focus);
          if (latest.current.open !== null) stage.current.setOpen(latest.current.open);
          setState("ready");
          window.addEventListener("scroll", follow, { passive: true, signal: listeners.signal });
          follow();
        })
        .catch((error) => {
          console.error("3D viewer could not start", error);
          if (!listeners.signal.aborted) setState("failed");
        });
    }, { rootMargin: "500px" });
    near.observe(frame);

    return () => {
      listeners.abort();
      near.disconnect();
      stage.current?.dispose();
      stage.current = null;
    };
  }, [load]);

  return (
    <div ref={host} className={styles.viewer} data-state={state} dir="ltr">
      {state !== "ready" && fallback}
      <canvas ref={canvas} aria-hidden="true" />
      {labels.map(({ id, text }) => (
        <span
          key={id}
          className={styles.mark}
          aria-hidden="true"
          ref={(node) => {
            if (node) marks.current.set(id, node);
            else marks.current.delete(id);
          }}
        >
          {onLabel
            ? <button type="button" tabIndex={-1} data-active={focus === id || undefined} onClick={() => onLabel(id)}>{text}</button>
            : <i dir="auto">{text}</i>}
        </span>
      ))}
    </div>
  );
}
