import * as THREE from "three";
import { box, createParts, cylinder, material, mesh, paint, type Model3D, type Shot } from "./modelKit";

export type DroneView = "classic" | "show" | "orbit" | "close" | "below" | "top";
export const DRONE_VIEWS: Record<DroneView, string> = { classic: "Side", show: "Show off (auto)", orbit: "Orbit", close: "Close up", below: "From below", top: "From above" };

export interface DroneScene extends Model3D {
  /** Height and target go from 0 to 100, thrust from 0 to 1. */
  place: (height: number, target: number, thrust: number) => void;
  setView: (view: DroneView) => void;
}

export type CarView = "follow" | "chase" | "sensors" | "track";
export const CAR_VIEWS: Record<CarView, string> = { follow: "Follow the car", chase: "Behind the car", sensors: "Sensor bar", track: "Whole track" };

/** A car, in millimetres. The car's origin is the middle of its driven axle. */
export interface CarSpec {
  body: "plate" | "round" | "arrow";
  length: number; width: number; wheels: number; wheelDiameter: number; wheelTrack: number; wheelX: number;
  sensors: number; pitch: number; sensorAhead: number;
}

export interface TrackScene extends Model3D {
  /** Position and heading in millimetres and radians; `seen` lights each sensor's LED. */
  place: (x: number, y: number, heading: number, seen: boolean[]) => void;
  setTrack: (points: [number, number][]) => void;
  setCar: (car: CarSpec) => void;
  /** A model of the user's own car, already scaled to metres and turned to face +x, or null. */
  setCustom: (object: THREE.Object3D | null) => void;
  setView: (view: CarView) => void;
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

  // Camera moves for showing the drone off. Angles are in the model's space (0 = in front).
  let view: DroneView = "classic";
  let clock = 0;
  const aim = new THREE.Vector3();
  const SHOWS: DroneView[] = ["orbit", "close", "below", "top"];
  const shotFor = (kind: DroneView): Shot | null => {
    const y = drone.position.y + 0.17;
    switch (kind) {
      case "orbit": return { target: aim.set(0, Math.max(0.7, y), 0), distance: 3.6, pitch: 0.28, yaw: -0.5 + clock * 0.35 };
      case "close": return { target: aim.set(0, y, 0), distance: 1.5, pitch: 0.18, yaw: -0.5 + Math.sin(clock * 0.4) * 0.6 };
      case "below": return { target: aim.set(0, Math.max(1.2, y), 0), distance: 2.6, pitch: -0.32, yaw: 0.6 + clock * 0.12 };
      case "top": return { target: aim.set(0, y * 0.6, 0), distance: 4.6, pitch: 1.25, yaw: clock * 0.1 };
      default: return null;
    }
  };

  const model: DroneScene = {
    root, parts, anchors: {},
    view: { yaw: -0.5, turn: 0, closed: 6.4, open: 6.4, pitch: 0.16, lookClosed: 1.25, lookOpen: 1.25, floor: -0.09, fit: 0.95 },
    tick(seconds) {
      if (view === "classic") return false;
      clock += seconds;
      return true;
    },
    camera() {
      // Show off: a new angle every 6 seconds, and the stage glides between them.
      return shotFor(view === "show" ? SHOWS[Math.floor(clock / 6) % SHOWS.length] : view);
    },
    setView(next) {
      view = next;
      model.redraw?.();
    },
    place(height, target, thrust) {
      drone.position.y = (THREE.MathUtils.clamp(height, 0, 112) / 100) * LIFT;
      goal.position.y = (target / 100) * LIFT + 0.16;
      props.forEach((prop, i) => { prop.rotation.y += (i % 2 ? 1 : -1) * (0.25 + thrust * 0.9); });
      model.redraw?.();
    }
  };
  return model;
}

const M = 0.001;   // the simulator works in millimetres, the scene in metres

/** A table with the track printed on it, and a car built from its real sizes. */
export async function buildTrack(): Promise<TrackScene> {
  const root = new THREE.Group();
  const { parts, part } = createParts(root);
  const world = part("world", [0, 0, 0], [0, 0, 0], [0, 1]);

  // --- the table: its size and print follow the track ---
  const side = material(0x6d5a3c, 0.8);
  const top = new THREE.MeshStandardMaterial({ roughness: 0.75 });
  const table = new THREE.Mesh(box(1, 0.04, 1), [side, side, top, side, side, side]);
  table.position.y = -0.02;
  table.receiveShadow = true;
  world.add(table);
  let tableSize = [2, 1.2];

  // --- the car ---
  const car = new THREE.Group();
  world.add(car);
  const built = new THREE.Group();
  const bar = new THREE.Group();
  car.add(built, bar);
  let custom: THREE.Object3D | null = null;
  let leds: THREE.MeshStandardMaterial[] = [];
  let spec: CarSpec | null = null;
  const pose = { x: 0, y: 0, heading: 0 };

  const black = material(0x1c1e22, 0.6);
  const clear = () => {
    for (const group of [built, bar]) {
      for (const child of [...group.children]) {
        group.remove(child);
        child.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
      }
    }
  };

  const view = { kind: "follow" as CarView };
  const aim = new THREE.Vector3();

  const model: TrackScene = {
    root, parts, anchors: {},
    view: { yaw: 0, turn: 0, closed: 3.2, open: 3.2, pitch: 1.0, lookClosed: 0, lookOpen: 0, floor: -0.05, fit: 1.9 },
    camera() {
      if (!spec) return null;
      const size = Math.max(spec.length, spec.width) * M;
      const forward = { x: Math.cos(pose.heading), z: Math.sin(pose.heading) };
      const behind = Math.atan2(-forward.x, -forward.z);
      const at = (ahead: number, y: number) => aim.set(pose.x * M + forward.x * ahead, y, pose.y * M + forward.z * ahead);
      switch (view.kind) {
        case "chase": return { target: at(spec.sensorAhead * M, 0.02), distance: 0.3 + size * 3.2, pitch: 0.42, yaw: behind };
        case "sensors": return { target: at(spec.sensorAhead * M, 0), distance: 0.12 + size * 1.3, pitch: 0.85, yaw: behind };
        case "track": return { target: aim.set(0, 0, 0), distance: Math.max(tableSize[0] * 1.15, tableSize[1] * 2), pitch: 1.05, yaw: 0 };
        default: return { target: at(spec.sensorAhead * M * 0.5, 0), distance: 0.5 + size * 5, pitch: 0.95, yaw: 0 };
      }
    },
    setView(kind) {
      view.kind = kind;
      model.redraw?.();
    },
    setTrack(points) {
      let [minX, maxX, minY, maxY] = [Infinity, -Infinity, Infinity, -Infinity];
      for (const [x, y] of points) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
      const w = maxX - minX + 500, h = maxY - minY + 500;
      const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
      tableSize = [w * M, h * M];
      const px = 2048 / w;
      // The stage gives each part its own copy of its materials, so paint the one the table really uses.
      const print = (table.material as THREE.MeshStandardMaterial[])[2];
      print.map?.dispose();
      print.map = paint(2048, Math.round(h * px), (c) => {
        c.fillStyle = "#ebe8df"; c.fillRect(0, 0, 2048, h * px);
        c.strokeStyle = "#d6d2c6"; c.lineWidth = 1.5;
        for (let x = 0; x <= w; x += 100) { c.beginPath(); c.moveTo(x * px, 0); c.lineTo(x * px, h * px); c.stroke(); }
        for (let y = 0; y <= h; y += 100) { c.beginPath(); c.moveTo(0, y * px); c.lineTo(2048, y * px); c.stroke(); }
        c.strokeStyle = "#15171b"; c.lineWidth = 19 * px; c.lineJoin = "round"; c.beginPath();
        for (const [x, y] of points) c.lineTo((x - cx + w / 2) * px, (y - cy + h / 2) * px);
        c.closePath(); c.stroke();
        // Start line, across the track at the first point
        const [sx, sy] = points[0], [nx, ny] = points[4];
        const a = Math.atan2(ny - sy, nx - sx);
        c.save(); c.translate((sx - cx + w / 2) * px, (sy - cy + h / 2) * px); c.rotate(a);
        c.fillStyle = "#d9a441"; c.fillRect(-4 * px, -45 * px, 8 * px, 90 * px); c.restore();
      });
      print.needsUpdate = true;
      table.scale.set(w * M, 1, h * M);
      table.position.set(cx * M, -0.02, cy * M);
      model.redraw?.();
    },
    setCar(next) {
      spec = next;
      clear();
      const L = next.length * M, W = next.width * M, r = (next.wheelDiameter / 2) * M, track = next.wheelTrack * M;
      const small = next.wheelDiameter < 45;
      const deck = r + 0.004;
      const bodyX = -next.wheelX * M;
      // Body: two acrylic plates, a round PCB or a pointed PCB
      if (next.body === "plate") {
        const acrylic = new THREE.MeshStandardMaterial({ color: 0xbfd7ea, roughness: 0.15, metalness: 0, transparent: true, opacity: 0.55 });
        mesh(box(L, 0.003, W), acrylic, built, bodyX, deck, 0);
        if (next.wheels === 4) {
          mesh(box(L, 0.003, W), acrylic, built, bodyX, deck + 0.035, 0);
          for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) mesh(cylinder(0.0015, 0.035, 8), material(0xd9a441, 0.3, 0.9), built, bodyX + x * L * 0.4, deck + 0.0175, z * W * 0.4);
        }
        mesh(box(0.068, 0.012, 0.053), material(0x1f5aa6, 0.5), built, bodyX - L * 0.1, deck + (next.wheels === 4 ? 0.043 : 0.008), 0);
        mesh(box(0.077, 0.021, 0.04), black, built, bodyX - L * 0.32 + 0.04, deck + (next.wheels === 4 ? 0.048 : 0.012), 0);
      } else if (next.body === "round") {
        mesh(cylinder(W / 2, 0.0016, 48), material(0x1c6b3c, 0.5), built, bodyX, deck, 0);
        mesh(box(0.035, 0.008, 0.03), black, built, bodyX - L * 0.12, deck + 0.005, 0);
      } else {
        const shape = new THREE.Shape();
        shape.moveTo(-L / 2, -W / 2); shape.lineTo(L * 0.15, -W / 2); shape.lineTo(L / 2, -W * 0.18);
        shape.lineTo(L / 2, W * 0.18); shape.lineTo(L * 0.15, W / 2); shape.lineTo(-L / 2, W / 2); shape.closePath();
        const plate = new THREE.ExtrudeGeometry(shape, { depth: 0.0016, bevelEnabled: false });
        plate.rotateX(Math.PI / 2);
        mesh(plate, material(0x14161a, 0.45), built, bodyX, deck + 0.0016, 0);
        mesh(box(0.045, 0.008, 0.02), material(0x2a62b8, 0.5), built, bodyX - L * 0.15, deck + 0.005, 0);
      }
      // Wheels and motors
      const axles = next.wheels === 4 ? [bodyX + L * 0.3, bodyX - L * 0.3] : [0];
      const tyre = small ? 0.012 : 0.026;
      for (const ax of axles) {
        for (const z of [-1, 1]) {
          const wheel = mesh(cylinder(r, tyre), black, built, ax, r, z * track / 2);
          wheel.rotation.x = Math.PI / 2;
          const hub = mesh(cylinder(r * 0.55, tyre + 0.002), material(small ? 0xc9ccd0 : 0xd9a441, 0.4, 0.4), built, ax, r, z * track / 2);
          hub.rotation.x = Math.PI / 2;
          if (small) {
            const motor = mesh(cylinder(0.006, 0.024, 16), material(0xc9ccd0, 0.3, 0.9), built, ax, r, z * (track / 2 - tyre / 2 - 0.014));
            motor.rotation.x = Math.PI / 2;
          } else {
            mesh(box(0.037, 0.022, 0.07 * 0.6), material(0xe0b62a, 0.55), built, ax, r, z * (track / 2 - tyre / 2 - 0.022));
          }
        }
      }
      if (next.wheels === 2) mesh(new THREE.SphereGeometry(Math.min(0.008, r * 0.4), 16, 12), material(0xc9ccd0, 0.2, 0.9), built, next.sensorAhead * M * 0.55 + (next.body === "round" ? 0 : 0.01), Math.min(0.008, r * 0.4), 0);
      // Sensor bar at the point the simulator reads, with one LED per sensor
      const span = Math.max(0.02, ((next.sensors - 1) * next.pitch + 14) * M);
      mesh(box(0.016, 0.0016, span), material(0x1c6b3c, 0.5), bar, next.sensorAhead * M, 0.012, 0);
      leds = [];
      for (let i = 0; i < next.sensors; i += 1) {
        const z = ((i - (next.sensors - 1) / 2) * next.pitch) * M;   // + is the car's left, as in the physics
        mesh(box(0.006, 0.004, 0.0045), black, bar, next.sensorAhead * M, 0.009, z);
        // Drawn over everything, so the reading points stay visible under the user's own model.
        const glow = new THREE.MeshStandardMaterial({ color: 0x301010, emissive: 0x000000, roughness: 0.4, depthTest: false });
        mesh(new THREE.SphereGeometry(0.0022, 10, 8), glow, bar, next.sensorAhead * M - 0.005, 0.0145, z).renderOrder = 10;
        leds.push(glow);
      }
      built.visible = !custom;
      model.place(pose.x, pose.y, pose.heading, []);
    },
    setCustom(object) {
      if (custom) car.remove(custom);
      custom = object;
      if (object) car.add(object);
      built.visible = !object;
      model.redraw?.();
    },
    place(x, y, heading, seen) {
      Object.assign(pose, { x, y, heading });
      car.position.set(x * M, 0, y * M);
      car.rotation.y = -heading;
      leds.forEach((led, i) => {
        const on = !!seen[i];
        led.emissive.setHex(on ? 0xff2a1a : 0x000000);
        led.color.setHex(on ? 0xff6a50 : 0x301010);
      });
      model.redraw?.();
    }
  };
  return model;
}
