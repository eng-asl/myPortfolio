import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

export interface ModelPart {
  /** Layer name used to focus this part; several parts can share one. */
  layer: string;
  group: THREE.Group;
  home: THREE.Vector3;
  /** Where the part travels when the model is fully open. */
  travel: THREE.Vector3;
  /** Start and end of this part's movement inside the 0..1 opening. */
  window: [number, number];
}

/** A wire that stays attached while the two parts it joins move apart. */
export interface Link {
  from: THREE.Object3D;
  to: THREE.Object3D;
  mesh: THREE.Mesh;
  /** How far the wire rises (or hangs, when negative) at its middle. */
  lift: number;
  radius: number;
  /** Points the wire passes on its way, for example through a hole in a door. */
  via?: THREE.Object3D[];
}

export interface Model3D {
  root: THREE.Group;
  parts: ModelPart[];
  anchors: Record<string, THREE.Object3D>;
  /** With `free`, the model spins slowly and can be thrown around to any angle. It then has no floor. */
  view: { yaw: number; turn: number; closed: number; open: number; pitch: number; lookClosed: number; lookOpen: number; floor: number; fit?: number; free?: boolean };
  links?: Link[];
  /** Parts that react to a click, by object name. */
  targets?: THREE.Object3D[];
  onPick?: (name: string) => void;
  /** Runs on every drawn frame; return true while something still moves. */
  tick?: (seconds: number) => boolean;
  /** Filled in by the stage: ask for a new frame after changing the model. */
  redraw?: () => void;
  /**
   * Optional moving camera, asked on every frame, in the model's own coordinates. `yaw` is the side the
   * camera stands on (0 = in front, on +z). Return null to use the fixed view. The stage eases towards it.
   */
  camera?: (seconds: number) => Shot | null;
  /** Set by the stage for a free model: stop spinning and face the viewer for a while. */
  hold?: () => void;
}

export type Vec3 = [number, number, number];

export interface Shot { target: THREE.Vector3; distance: number; pitch: number; yaw: number }

export const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
export const cylinder = (r: number, h: number, sides = 32) => new THREE.CylinderGeometry(r, r, h, sides);

export function material(color: number, roughness = 0.6, metalness = 0) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

export function mesh(geometry: THREE.BufferGeometry, surface: THREE.Material, parent: THREE.Object3D, x = 0, y = 0, z = 0) {
  const item = new THREE.Mesh(geometry, surface);
  item.position.set(x, y, z);
  item.castShadow = item.receiveShadow = true;
  parent.add(item);
  return item;
}

export function anchor(parent: THREE.Object3D, x: number, y: number, z: number) {
  const point = new THREE.Object3D();
  point.position.set(x, y, z);
  parent.add(point);
  return point;
}

export function createParts(root: THREE.Group) {
  const parts: ModelPart[] = [];
  const part = (layer: string, home: Vec3, travel: Vec3, window: [number, number]) => {
    const group = new THREE.Group();
    group.position.set(...home);
    root.add(group);
    parts.push({ layer, group, home: new THREE.Vector3(...home), travel: new THREE.Vector3(...travel), window });
    return group;
  };
  return { parts, part };
}

export function circleHole(x: number, y: number, r: number) {
  const path = new THREE.Path();
  path.absarc(x, y, r, 0, Math.PI * 2, true);
  return path;
}

export function roundedRect<T extends THREE.Path>(path: T, w: number, h: number, r: number) {
  const x = w / 2;
  const y = h / 2;
  path.moveTo(-x + r, -y);
  path.lineTo(x - r, -y);
  path.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  path.lineTo(x, y - r);
  path.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  path.lineTo(-x + r, y);
  path.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  path.lineTo(-x, -y + r);
  path.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  return path;
}

/** Extrudes a flat outline upwards from y = 0. */
export function slab(shape: THREE.Shape, height: number, bevel = 0.012) {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: height - bevel * 2,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelThickness: bevel,
    bevelSegments: 3,
    curveSegments: 20
  });
  geometry.translate(0, 0, bevel);
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

export function paint(width: number, height: number, draw: (context: CanvasRenderingContext2D) => void, color = true) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d")!);
  const texture = new THREE.CanvasTexture(canvas);
  if (color) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Small repeatable random source, so a model looks the same on every visit. */
export function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

/** Loads a board exported from KiCad. Units are millimetres, with the same origin as the board file. */
export async function loadBoard(name: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const { scene } = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(`${base}/models/${name}.glb`);
  scene.scale.setScalar(1000);
  const board = new THREE.Group();
  board.add(scene);
  board.traverse((object) => {
    if (object instanceof THREE.Mesh) object.castShadow = object.receiveShadow = true;
  });
  board.updateMatrixWorld(true);
  return board;
}

/** Shows the tracks under the solder mask. Size in millimetres; the picture comes from scripts/boards/copper.mjs. */
export async function addCopper(board: THREE.Group, name: string, width: number, depth: number, color: number) {
  const map = await new THREE.TextureLoader().loadAsync(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/models/${name}-copper.webp`);
  map.anisotropy = 8;
  const surface = new THREE.MeshStandardMaterial({ color, map, transparent: true, opacity: 0.85, roughness: 0.38, metalness: 0.15, depthWrite: false });
  const layer = mesh(new THREE.PlaneGeometry(width, depth), surface, board, width / 2, 1.574, depth / 2);
  layer.rotation.x = -Math.PI / 2;
  layer.castShadow = false;
}

/** The signature from the site header, as flat print. `height` is the height of the print area. */
export async function wordmark(parent: THREE.Object3D, x: number, y: number, z: number, height: number, color: string) {
  const header = document.querySelector(".brand-arabic");
  const font = `700 150px ${header ? getComputedStyle(header).fontFamily : "serif"}`;
  const text = "بشمهندس عسل";
  await document.fonts.load(font, text).catch(() => undefined);
  const map = paint(1024, 320, (c) => {
    c.font = font;
    c.direction = "rtl";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = color;
    const size = 980 / c.measureText(text).width;
    c.translate(512, 160);
    c.scale(size, size);
    c.fillText(text, 0, 0);
  });
  const print = mesh(new THREE.PlaneGeometry(height * 3.2, height), new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), parent, x, y, z);
  print.rotation.x = -Math.PI / 2;
  print.castShadow = false;
  return print;
}

const UP: Vec3 = [0, 1, 0];

/** An end of a wire that leaves in a fixed direction, like a screw terminal or a pin. */
export function port(parent: THREE.Object3D, x: number, y: number, z: number, direction: Vec3 = UP) {
  const point = anchor(parent, x, y, z);
  point.userData.out = new THREE.Vector3(...direction);
  return point;
}

const housing = material(0x17181b, 0.55);
const contact = material(0xd2b06a, 0.3, 1);

/** A jumper-wire connector pushed on a row of 2.54 mm pins. Units are millimetres. Returns one wire end per pin. */
export function jumper(parent: THREE.Object3D, x: number, y: number, z: number, count = 1, height = 14, along: "x" | "z" = "x") {
  return Array.from({ length: count }, (_, i) => {
    const px = x + (along === "x" ? i * 2.54 : 0);
    const pz = z + (along === "z" ? i * 2.54 : 0);
    mesh(box(2.44, height, 2.44), housing, parent, px, y + height / 2, pz);
    // The small window where the metal contact shows
    mesh(box(1.1, 3.2, 2.5), contact, parent, px, y + height * 0.55, pz);
    return port(parent, px, y + height - 0.4, pz);
  });
}

export function link(root: THREE.Group, from: THREE.Object3D, to: THREE.Object3D, color: number, lift = 0.25, radius = 0.011, via?: THREE.Object3D[]): Link {
  const item = new THREE.Mesh(new THREE.BufferGeometry(), material(color, 0.5));
  item.castShadow = true;
  root.add(item);
  return { from, to, mesh: item, lift, radius, via };
}

const start = new THREE.Vector3();
const end = new THREE.Vector3();
const turn = new THREE.Quaternion();
const rootTurn = new THREE.Quaternion();

export function updateLink({ from, to, mesh: item, lift, radius, via }: Link, root: THREE.Object3D) {
  root.worldToLocal(from.getWorldPosition(start));
  root.worldToLocal(to.getWorldPosition(end));
  const gap = start.distanceTo(end);
  root.getWorldQuaternion(rootTurn).invert();
  // A wire leaves a terminal straight, then bends
  const leave = (tip: THREE.Object3D, point: THREE.Vector3, reach: number) => {
    const out = tip.userData.out as THREE.Vector3 | undefined;
    if (!out) return null;
    return out.clone().applyQuaternion(tip.getWorldQuaternion(turn)).applyQuaternion(rootTurn).normalize().multiplyScalar(reach).add(point);
  };
  let curve: THREE.Curve<THREE.Vector3>;
  if (via) {
    const stub = Math.abs(lift);
    const middle = via.map((point) => root.worldToLocal(point.getWorldPosition(new THREE.Vector3())));
    const points = [start.clone(), leave(from, start, stub), ...middle, leave(to, end, stub), end.clone()];
    curve = new THREE.CatmullRomCurve3(points.filter((point) => point !== null), false, "centripetal");
  } else {
    const reach = Math.max(Math.abs(lift), gap * 0.35);
    const rise = new THREE.Vector3(0, lift, 0);
    curve = new THREE.CubicBezierCurve3(
      start.clone(),
      leave(from, start, reach) ?? start.clone().lerp(end, 0.2).add(rise),
      leave(to, end, reach) ?? start.clone().lerp(end, 0.8).add(rise),
      end.clone()
    );
  }
  item.geometry.dispose();
  item.geometry = new THREE.TubeGeometry(curve, via ? 90 : 28, radius, 8);
}
