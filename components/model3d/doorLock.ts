import * as THREE from "three";
import { addCopper, anchor, box, createParts, cylinder, jumper, link, loadBoard, material, mesh, paint, port, roundedRect, slab, wordmark, type Model3D } from "./modelKit";
import type { LockState } from "./lockFirmware";

// Both boards come from scripts/boards: the Proteus circuit, laid out in KiCad. Units here are millimetres.
// The door, the bolt and the key caps are added so you can see what the motor and the keys do.
export const KEY_ROWS = [["7", "8", "9", "÷"], ["4", "5", "6", "×"], ["1", "2", "3", "-"], ["K", "0", "=", "+"]];
const SCALE = 0.0145;

const capArt = (text: string, color: string, ink: string) => paint(128, 128, (c) => {
  c.fillStyle = color;
  c.fillRect(0, 0, 128, 128);
  c.fillStyle = ink;
  c.font = `700 ${text.length > 1 ? 40 : 76}px Arial, sans-serif`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(text, 64, 68);
});

export interface DoorLock extends Model3D {
  show: (state: LockState) => void;
  press: (key: string) => void;
}

export async function createDoorLock(onKey: (key: string) => void): Promise<DoorLock> {
  const [keypadBoard, controlBoard] = await Promise.all([loadBoard("lock-hmi"), loadBoard("lock-ecu")]);
  const MASK = 0x1d5a94;
  await Promise.all([
    addCopper(keypadBoard, "lock-hmi", 124, 102, MASK),
    addCopper(controlBoard, "lock-ecu", 112, 78, MASK),
    wordmark(keypadBoard, 96, 1.6, 91, 9, "#f1efe8"),
    wordmark(controlBoard, 96, 1.6, 72, 6, "#f1efe8")
  ]);
  const root = new THREE.Group();
  root.scale.setScalar(SCALE);
  const { parts, part } = createParts(root);
  const steel = material(0xc4c8ce, 0.28, 1);
  const black = material(0x15161a, 0.55);

  // Outside: keypad board
  const outside = part("outside", [-152, 0, -51], [0, 0, 0], [0, 1]);
  outside.add(keypadBoard);
  const screen = document.createElement("canvas");
  screen.width = 1056;
  screen.height = 256;
  const pen = screen.getContext("2d")!;
  const screenMap = new THREE.CanvasTexture(screen);
  screenMap.colorSpace = THREE.SRGBColorSpace;
  screenMap.anisotropy = 8;
  const glass = new THREE.Raycaster(new THREE.Vector3(46, 60, 25.5), new THREE.Vector3(0, -1, 0)).intersectObject(keypadBoard, true)[0]?.point.y ?? 12;
  const display = mesh(new THREE.PlaneGeometry(65, 15.8), new THREE.MeshStandardMaterial({ color: 0, emissive: 0xffffff, emissiveMap: screenMap, roughness: 0.4 }), outside, 46, glass + 0.15, 25.5);
  display.rotation.x = -Math.PI / 2;
  display.castShadow = false;

  const caps = new Map<string, THREE.Object3D>();
  const capShape = slab(roundedRect(new THREE.Shape(), 11.4, 10.6, 1.6), 4, 0.6);
  const capFace = new THREE.PlaneGeometry(8.6, 8.2);
  KEY_ROWS.forEach((row, r) => row.forEach((key, c) => {
    const isDigit = /\d/.test(key);
    const color = key === "K" ? "#5d9c56" : key === "=" ? "#1579b8" : isDigit ? "#e6e1d3" : "#16787a";
    const cap = mesh(capShape, material(new THREE.Color(color).getHex(), 0.55), outside, 17.25 + c * 15, 6, 50.25 + r * 13.2);
    cap.name = key;
    const face = mesh(capFace, new THREE.MeshStandardMaterial({ map: capArt(key === "K" ? "ON/C" : key, color, isDigit ? "#44464b" : "#ffffff"), roughness: 0.55 }), cap, 0, 4.05, 0);
    face.rotation.x = -Math.PI / 2;
    face.castShadow = false;
    caps.set(key, cap);
  }));

  // The door between them
  const door = part("door", [0, 0, 0], [0, 0, 0], [0, 1]);
  mesh(box(14, 46, 124), new THREE.MeshStandardMaterial({ color: 0x8a5a33, roughness: 0.6 }), door, 0, 14, 0);
  mesh(cylinder(5, 14.6), black, door, 0, 4, -44).rotation.z = Math.PI / 2;

  // Inside: control board, motor and bolt
  const inside = part("inside", [26, 0, -51], [0, 0, 0], [0, 1]);
  inside.add(controlBoard);
  const mechanism = part("bolt", [72, 0, 52], [0, 0, 0], [0, 1]);
  mesh(box(96, 3, 34), steel, mechanism, 0, 0, 0);
  const motor = new THREE.Group();
  motor.position.set(-26, 15, 0);
  motor.rotation.z = Math.PI / 2;
  mechanism.add(motor);
  mesh(cylinder(12, 30, 40), steel, motor);
  mesh(cylinder(12.2, 8, 40), black, motor, 0, 12, 0);
  const shaft = new THREE.Group();
  motor.add(shaft);
  mesh(cylinder(3, 42, 24), steel, shaft, 0, -32, 0);
  for (let i = 0; i < 14; i++) mesh(new THREE.TorusGeometry(3.4, 0.5, 8, 24), steel, shaft, 0, -22 - i * 2, 0).rotation.x = Math.PI / 2 + 0.16;
  const bolt = new THREE.Group();
  mechanism.add(bolt);
  mesh(box(40, 11, 13), material(0xd9a441, 0.28, 1), bolt, 34, 15, 0);
  for (const z of [-11, 11]) mesh(box(12, 24, 4), black, mechanism, 36, 12, z);
  const strike = mesh(box(8, 40, 40), material(0x8a5a33, 0.6), mechanism, 66, 18, 0);
  strike.name = "strike";
  mesh(box(1, 16, 18), black, mechanism, 61.6, 15, 0);

  // A four-wire cable: off the keypad header, through the hole in the door, onto the control header
  const COLORS = [0xd23a2e, 0x1b1c20, 0xe0a83e, 0x3b78c4];
  const keypadEnds = jumper(outside, 104, 4.1, 8, 4);
  const controlEnds = jumper(inside, 18, 4.1, 72, 4);
  const links = COLORS.map((color, i) => {
    const y = i < 2 ? 1.1 : -1.1;
    const z = i % 2 ? 1.1 : -1.1;
    return link(root, keypadEnds[i], controlEnds[i], color, 6, 0.95, [
      anchor(door, -20, 12 + y, -44 + z), anchor(door, -9, 5 + y, -44 + z), anchor(door, 9, 5 + y, -44 + z),
      anchor(door, 16 + i, 3, -24), anchor(door, 17 + i * 1.6, 3, 4), anchor(door, 26 + i * 2, 16, 24 + i)
    ]);
  });
  // Motor wires: into the front of the screw terminal, then around the board to the back of the motor
  links.push(...([[38, 0xd23a2e, 18, -4], [32.92, 0x1b1c20, 12, 4]] as const).map(([z, color, tabY, tabZ], i) =>
    link(root, port(inside, 103.6, 5.2, z, [1, 0, 0]), port(mechanism, -42, tabY, tabZ, [-1, 0, 0]), color, 9, 1.05, [
      anchor(inside, 119 + i * 3, 2.6, 46), anchor(inside, 117 + i * 3, 1.4, 74 + i * 3), anchor(inside, 106, 1.4, 83 + i * 2.6),
      anchor(inside, 50, 1.4, 83 + i * 2.6), anchor(inside, 6 - i * 2, 1.6, 85 + i * 2.6), anchor(inside, -5 - i * 2, 6, 94 + i * 3)
    ])));
  for (const [y, z] of [[18, -4], [12, 4]]) mesh(box(3, 3.4, 0.8), steel, mechanism, -42.4, y, z);

  // Rings that spread from the buzzer while it sounds
  const sound = new THREE.MeshBasicMaterial({ color: 0xff3b28, transparent: true, side: THREE.DoubleSide });
  const waves = [0, 1, 2].map(() => {
    const ring = mesh(new THREE.TorusGeometry(1, 0.06, 8, 48), sound.clone(), inside, 85.8, 14, 58);
    ring.rotation.x = Math.PI / 2;
    ring.castShadow = ring.receiveShadow = ring.visible = false;
    return ring;
  });

  const pressed = new Map<THREE.Object3D, number>();
  let state: LockState = { lines: ["", ""], doorOpen: false, alarm: false, message: "" };
  let travel = 0;
  let clock = 0;

  const model: DoorLock = {
    root,
    parts,
    links,
    targets: [...caps.values()],
    onPick: onKey,
    anchors: {
      outside: anchor(outside, 8, 14, 2),
      inside: anchor(inside, 34, 12, 2),
      door: anchor(door, 0, 38, -60),
      bolt: anchor(mechanism, 34, 22, 0)
    },
    view: { yaw: -0.06, turn: 0, closed: 7.1, open: 7.1, pitch: 0.94, lookClosed: -0.35, lookOpen: -0.35, floor: -0.12, fit: 1.5 },
    show(next) {
      state = next;
      pen.fillStyle = "#a4bd1c";
      pen.fillRect(0, 0, screen.width, screen.height);
      pen.font = "700 84px Consolas, 'Courier New', monospace";
      pen.textBaseline = "middle";
      next.lines.forEach((line, row) => {
        for (let i = 0; i < 16; i++) {
          pen.fillStyle = "rgba(20,30,0,.07)";
          pen.fillRect(20 + i * 64, 22 + row * 112, 56, 98);
          pen.fillStyle = "#162004";
          if (line[i]) pen.fillText(line[i], 24 + i * 64, 74 + row * 112);
        }
      });
      screenMap.needsUpdate = true;
      model.redraw?.();
    },
    press(key) {
      const cap = caps.get(key);
      if (cap) pressed.set(cap, 1);
      model.redraw?.();
    },
    tick(seconds) {
      let moving = false;
      for (const [cap, amount] of pressed) {
        const next = Math.max(0, amount - seconds * 6);
        cap.position.y = 6 - Math.sin(Math.min(1, next) * Math.PI) * 1.8;
        if (next) pressed.set(cap, next);
        else pressed.delete(cap);
        moving = true;
      }
      const goal = state.doorOpen ? 1 : 0;
      if (travel !== goal) {
        const step = Math.sign(goal - travel) * seconds * 0.9;
        travel = Math.abs(goal - travel) <= Math.abs(step) ? goal : travel + step;
        shaft.rotation.y += step * 26;
        bolt.position.x = 14 - travel * 22;
        moving = true;
      }
      clock += seconds;
      waves.forEach((ring, i) => {
        const age = (clock * 1.4 + i / waves.length) % 1;
        ring.visible = state.alarm;
        ring.scale.setScalar(7 + age * 26);
        ring.material.opacity = 1 - age;
      });
      return moving || state.alarm;
    }
  };
  bolt.position.x = 14;
  return model;
}
