import * as THREE from "three";
import { box, createParts, cylinder, material, mesh, paint, type Model3D } from "./modelKit";

export interface DroneScene extends Model3D {
  /** Height and target go from 0 to 100, thrust from 0 to 1. */
  place: (height: number, target: number, thrust: number) => void;
}

export interface TrackScene extends Model3D {
  place: (x: number, y: number, heading: number) => void;
}

const LIFT = 2.5;

/** A quadcopter beside a measuring pole. The gold frame is the height it has to hold. */
export async function buildDrone(): Promise<DroneScene> {
  const root = new THREE.Group();
  const { parts, part } = createParts(root);
  const world = part("world", [0, 0, 0], [0, 0, 0], [0, 1]);
  const gold = material(0xd9a441, 0.4, 0.5);
  const dark = material(0x24272d, 0.55, 0.2);

  const ground = mesh(box(3.4, 0.08, 2.2), material(0x2a2e36, 0.8), world, 0, -0.04, 0);
  ground.castShadow = false;
  const pad = paint(256, 256, (c) => {
    c.fillStyle = "#343943"; c.fillRect(0, 0, 256, 256);
    c.strokeStyle = "#d9a441"; c.lineWidth = 10; c.strokeRect(14, 14, 228, 228);
    c.fillStyle = "#d9a441"; c.font = "700 150px Arial"; c.textAlign = "center"; c.fillText("H", 128, 182);
  });
  const padMesh = mesh(box(1, 0.02, 1), new THREE.MeshStandardMaterial({ map: pad, roughness: 0.8 }), world, 0, 0.01, 0);
  padMesh.castShadow = false;

  const scale = paint(128, 1024, (c) => {
    c.fillStyle = "#eceae4"; c.fillRect(0, 0, 128, 1024);
    c.fillStyle = "#191c21"; c.font = "700 46px Arial"; c.textAlign = "right";
    for (let i = 0; i <= 20; i += 1) {
      const y = 1012 - i * 50;
      const main = i % 4 === 0;
      c.fillRect(0, y - 3, main ? 44 : 22, 6);
      if (main) c.fillText(String(i * 5), 122, Math.min(1014, Math.max(40, y + 16)));
    }
  });
  mesh(box(0.28, LIFT + 0.1, 0.05), new THREE.MeshStandardMaterial({ map: scale, roughness: 0.7 }), world, -1.35, (LIFT + 0.1) / 2, -0.35);

  const goal = new THREE.Group();
  world.add(goal);
  for (const z of [-0.8, 0.8]) mesh(box(2, 0.025, 0.025), gold, goal, 0, 0, z);
  for (const x of [-1, 1]) mesh(box(0.025, 0.025, 1.6), gold, goal, x, 0, 0);

  const drone = new THREE.Group();
  world.add(drone);
  mesh(box(0.36, 0.1, 0.26), dark, drone, 0, 0.16, 0);
  mesh(box(0.28, 0.05, 0.2), material(0x1b4f9c, 0.5), drone, 0, 0.235, 0);
  mesh(box(0.1, 0.07, 0.05), material(0x0c0d10, 0.2), drone, 0, 0.13, 0.15);
  mesh(box(0.26, 0.07, 0.16), material(0x9d2f2b, 0.5), drone, 0, 0.08, 0);
  const props: THREE.Group[] = [];
  const blade = material(0xe8e6df, 0.5);
  const blur = new THREE.MeshBasicMaterial({ color: 0xe8e6df, transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false });
  for (const [i, [x, z]] of [[-1, -1], [1, -1], [-1, 1], [1, 1]].entries()) {
    const arm = mesh(box(0.62, 0.045, 0.06), dark, drone, x * 0.24, 0.165, z * 0.24);
    arm.rotation.y = x * z > 0 ? -Math.PI / 4 : Math.PI / 4;
    mesh(cylinder(0.055, 0.1), material(0x9aa0a8, 0.3, 0.9), drone, x * 0.45, 0.21, z * 0.45);
    mesh(cylinder(0.012, 0.18, 8), dark, drone, x * 0.4, 0.075, z * 0.4);
    const prop = new THREE.Group();
    prop.position.set(x * 0.45, 0.275, z * 0.45);
    drone.add(prop);
    mesh(box(0.5, 0.008, 0.045), blade, prop).rotation.x = i % 2 ? 0.18 : -0.18;
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.26, 32), blur);
    disc.rotation.x = -Math.PI / 2;
    prop.add(disc);
    props.push(prop);
  }

  const model: DroneScene = {
    root, parts, anchors: {},
    view: { yaw: -0.5, turn: 0, closed: 6.4, open: 6.4, pitch: 0.16, lookClosed: 1.25, lookOpen: 1.25, floor: -0.09, fit: 0.95 },
    place(height, target, thrust) {
      drone.position.y = (THREE.MathUtils.clamp(height, 0, 112) / 100) * LIFT;
      goal.position.y = (target / 100) * LIFT + 0.16;
      props.forEach((prop, i) => { prop.rotation.y += (i % 2 ? 1 : -1) * (0.25 + thrust * 0.9); });
      model.redraw?.();
    }
  };
  return model;
}

/** Metres per simulator unit, so a lap of 800 units fits the table. */
const UNIT = 6.4 / 800;

/** A two wheel car with a line sensor on a printed track. */
export async function buildTrack(offsetAt: (x: number) => number): Promise<TrackScene> {
  const root = new THREE.Group();
  const { parts, part } = createParts(root);
  const world = part("world", [0, 0, 0], [0, 0, 0], [0, 1]);

  const floor = paint(2048, 640, (c) => {
    c.fillStyle = "#e6e3da"; c.fillRect(0, 0, 2048, 640);
    c.strokeStyle = "#cfcbc0"; c.lineWidth = 2;
    for (let x = 0; x <= 2048; x += 128) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 640); c.stroke(); }
    for (let y = 64; y < 640; y += 128) { c.beginPath(); c.moveTo(0, y); c.lineTo(2048, y); c.stroke(); }
    c.strokeStyle = "#15171b"; c.lineWidth = 17; c.beginPath();
    for (let i = 0; i <= 400; i += 1) {
      const x = i * 2;
      c.lineTo((x / 800) * 2048, 320 + offsetAt(x) * (2048 / 800));
    }
    c.stroke();
  });
  const top = new THREE.MeshStandardMaterial({ map: floor, roughness: 0.75 });
  const side = material(0x6d5a3c, 0.8);
  const table = new THREE.Mesh(box(6.4, 0.1, 2), [side, side, top, side, side, side]);
  table.position.y = -0.05;
  table.receiveShadow = true;
  world.add(table);

  const car = new THREE.Group();
  world.add(car);
  const black = material(0x1c1e22, 0.6);
  mesh(box(0.4, 0.035, 0.26), material(0x15458f, 0.5), car, 0, 0.09, 0);
  mesh(box(0.2, 0.06, 0.13), black, car, -0.06, 0.14, 0);
  mesh(box(0.09, 0.02, 0.09), material(0xc9ccd0, 0.3, 0.8), car, 0.1, 0.12, 0);
  mesh(box(0.05, 0.025, 0.24), material(0x9d2f2b, 0.5), car, 0.23, 0.045, 0);
  for (const z of [-0.08, -0.04, 0, 0.04, 0.08]) mesh(box(0.02, 0.012, 0.02), black, car, 0.23, 0.027, z);
  for (const z of [-0.16, 0.16]) {
    const wheel = mesh(cylinder(0.085, 0.05), black, car, -0.08, 0.085, z);
    wheel.rotation.x = Math.PI / 2;
    const hub = mesh(cylinder(0.045, 0.054), material(0xd9a441, 0.4, 0.4), car, -0.08, 0.085, z);
    hub.rotation.x = Math.PI / 2;
  }
  mesh(new THREE.SphereGeometry(0.028, 16, 12), material(0xc9ccd0, 0.2, 0.9), car, 0.15, 0.028, 0);

  const model: TrackScene = {
    root, parts, anchors: {},
    view: { yaw: 0, turn: 0, closed: 8.6, open: 8.6, pitch: 0.8, lookClosed: 0, lookOpen: 0, floor: -0.11, fit: 2.35 },
    place(x, y, heading) {
      // The sensor bar sits on the point the simulator steers.
      car.position.set((x - 400) * UNIT, 0, y * UNIT);
      car.rotation.y = -heading;
      model.redraw?.();
    }
  };
  return model;
}
