import * as THREE from "three";
import { createParts, cylinder, material, mesh, paint, type Model3D } from "./modelKit";

export interface ResistorModel extends Model3D {
  setBands: (colors: string[]) => void;
  /** 0 is cold, 1 is glowing. */
  setHeat: (heat: number) => void;
}

const BODY = 1.5;
const CAP = 0.36;
const WAIST = 0.29;
const HOT = new THREE.Color(0x5a1606);

/** Radius of the painted body at a position from -BODY to BODY: two round caps and a thinner middle. */
function radiusAt(x: number) {
  const side = Math.abs(x);
  if (side > BODY - 0.12) return CAP * Math.sqrt(Math.max(0, 1 - ((side - (BODY - 0.12)) / 0.12) ** 2));
  if (side > BODY - 0.52) return CAP;
  const t = THREE.MathUtils.clamp((BODY - 0.52 - side) / 0.16, 0, 1);
  return THREE.MathUtils.lerp(CAP, WAIST, t * t * (3 - 2 * t));
}

function ring(from: number, to: number, steps: number, extra = 0) {
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const x = THREE.MathUtils.lerp(from, to, i / steps);
    return new THREE.Vector2(Math.max(0.0001, radiusAt(x) + extra), x);
  });
  return new THREE.LatheGeometry(points, 56);
}

/** An axial resistor soldered on a small board. The bands take the colours picked in the calculator. */
export async function buildResistor(count: number, name = "R1", back = ""): Promise<ResistorModel> {
  const root = new THREE.Group();
  const { parts, part } = createParts(root);
  const stage = part("resistor", [0, 0, 0], [0, 0, 0], [0, 1]);

  const top = paint(1024, 512, (c) => {
    c.fillStyle = "#123a2b";
    c.fillRect(0, 0, 1024, 512);
    c.strokeStyle = "#1d5140";
    c.lineWidth = 12;
    c.beginPath();
    c.moveTo(0, 256); c.lineTo(86, 256);
    c.moveTo(938, 256); c.lineTo(1024, 256);
    c.stroke();
    c.strokeStyle = c.fillStyle = "#e9ece6";
    c.lineWidth = 5;
    c.strokeRect(236, 158, 552, 196);
    c.font = "700 54px Arial";
    c.textAlign = "center";
    c.fillText(name, 512, 128);
  });
  const boardTop = new THREE.MeshStandardMaterial({ map: top, roughness: 0.5 });
  const edge = material(0xb7a25e, 0.8);
  const under = paint(1024, 384, (c) => {
    c.fillStyle = "#123a2b";
    c.fillRect(0, 0, 1024, 384);
    c.fillStyle = "#c9ccd0";
    for (const x of [91, 933]) {
      c.beginPath();
      c.arc(x, 192, 26, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = "#e9ece6";
    c.font = "700 58px Arial";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(back, 512, 192);
  });
  const boardBack = new THREE.MeshStandardMaterial({ map: under, roughness: 0.5 });
  const board = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.12, 2.1), [edge, edge, boardTop, boardBack, edge, edge]);
  board.position.y = -0.62;
  board.receiveShadow = true;
  stage.add(board);

  const tin = material(0xc9ccd0, 0.28, 0.95);
  const solder = material(0xb9bdc3, 0.35, 0.9);
  for (const side of [-1, 1]) {
    const path = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 1.4, 0, 0), new THREE.Vector3(side * 1.95, 0, 0), new THREE.Vector3(side * 2.2, -0.06, 0),
      new THREE.Vector3(side * 2.3, -0.3, 0), new THREE.Vector3(side * 2.3, -0.66, 0)
    ]);
    mesh(new THREE.TubeGeometry(path, 40, 0.045, 12), tin, stage);
    const pad = mesh(cylinder(0.17, 0.012), material(0xd9a441, 0.35, 0.8), stage, side * 2.3, -0.553);
    pad.castShadow = false;
    mesh(new THREE.ConeGeometry(0.12, 0.14, 24), solder, stage, side * 2.3, -0.49);
  }

  const body = mesh(ring(-BODY, BODY, 90), material(0xdcc596, 0.42), stage);
  body.rotation.z = -Math.PI / 2;

  // The last band is the tolerance, so it stands apart from the others like on a real resistor.
  const centres = count === 5 ? [-1.2, -0.72, -0.34, 0.04, 1.2] : [-1.2, -0.62, -0.14, 1.2];
  const bands = centres.map((x, index) => {
    const surface = new THREE.MeshStandardMaterial({ roughness: 0.4 });
    const item = mesh(ring(x - 0.1, x + 0.1, 8, 0.006), surface, stage);
    item.rotation.z = -Math.PI / 2;
    item.name = String(index);
    return item;
  });

  const model: ResistorModel = {
    root, parts, anchors: {}, targets: bands,
    view: { yaw: -0.22, turn: 0, closed: 6.6, open: 6.6, pitch: 0.5, lookClosed: -0.2, lookOpen: -0.2, floor: -0.7, fit: 1.75 },
    setBands(colors) {
      colors.forEach((color, index) => {
        const surface = bands[index].material as THREE.MeshStandardMaterial;
        bands[index].visible = color !== "transparent";
        if (color === "transparent") return;
        surface.color.set(color);
        const metal = color === "#c9a227" || color === "#c7c9cc";
        surface.metalness = metal ? 0.75 : 0;
        surface.roughness = metal ? 0.3 : 0.45;
      });
      model.redraw?.();
    },
    setHeat(heat) {
      // The light paint has to darken first, or the red glow only washes it out.
      const surface = body.material as THREE.MeshStandardMaterial;
      surface.color.set(0xdcc596).lerp(HOT, Math.min(1, heat * 1.6));
      for (const item of [body, ...bands]) {
        const glow = item.material as THREE.MeshStandardMaterial;
        glow.emissive.set(0xff2a00);
        glow.emissiveIntensity = heat ** 1.5 * (item === body ? 2.4 : 0.8);
      }
      model.redraw?.();
    }
  };
  return model;
}
