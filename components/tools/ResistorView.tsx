"use client";

import { useCallback, useEffect, useRef } from "react";
import { ModelViewer } from "@/components/model3d/ModelViewer";
import type { ResistorModel } from "@/components/model3d/resistor";
import { ResistorBandsDiagram } from "./diagrams/ResistorBandsDiagram";

type ResistorViewProps = {
  bands: string[];
  /** A click on a band in the 3D view asks for the next colour of that band. */
  onBand: (index: number) => void;
};

const NONE: { id: string; text: string }[] = [];

export function ResistorView({ bands, onBand }: ResistorViewProps) {
  const model = useRef<ResistorModel | null>(null);
  const latest = useRef({ bands, onBand });
  const count = bands.length;

  const key = bands.join();
  useEffect(() => {
    latest.current = { bands, onBand };
    model.current?.setBands(bands);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, onBand]);

  const load = useCallback(async () => {
    const { buildResistor } = await import("@/components/model3d/resistor");
    const next = await buildResistor(count);
    next.onPick = (name) => latest.current.onBand(Number(name));
    next.setBands(latest.current.bands);
    model.current = next;
    return next;
  }, [count]);

  return (
    <div className="resistor-view">
      <ModelViewer load={load} labels={NONE} open={0} fallback={<ResistorBandsDiagram bands={bands} />} />
      <p>Turn it with the mouse. Click a band to change its colour.</p>
    </div>
  );
}
