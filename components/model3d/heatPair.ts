import * as THREE from "three";
import type { Model3D } from "./modelKit";
import { buildResistor } from "./resistor";

export interface HeatPairModel extends Model3D {
  setHeat: (ac: number, dc: number) => void;
}

/** 100 ohm, 5%: brown, black, brown, gold. */
const BANDS = ["#7a4a24", "#111111", "#7a4a24", "#c9a227"];

/** Two equal resistors side by side: one on AC, one on DC. Each glows with its own power. */
export async function buildHeatPair(): Promise<HeatPairModel> {
  const root = new THREE.Group();
  const [ac, dc] = await Promise.all([buildResistor(4, "AC"), buildResistor(4, "DC")]);
  [ac, dc].forEach((item, index) => {
    item.root.position.x = index ? 2.95 : -2.95;
    root.add(item.root);
    item.setBands(BANDS);
  });

  const model: HeatPairModel = {
    root,
    parts: [...ac.parts, ...dc.parts],
    anchors: {},
    view: { yaw: 0, turn: 0, closed: 6.6, open: 6.6, pitch: 0.75, lookClosed: -0.35, lookOpen: -0.35, floor: -0.7, fit: 3.35 },
    setHeat(left, right) {
      ac.setHeat(left);
      dc.setHeat(right);
      model.redraw?.();
    }
  };
  return model;
}
