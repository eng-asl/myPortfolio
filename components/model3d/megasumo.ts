import * as THREE from "three";
import { addCopper, anchor, box, circleHole, createParts, cylinder, jumper, link, loadBoard, material, mesh, paint, port, seeded, type Link, type Model3D } from "./modelKit";

// MegaSumo, rebuilt from the project's own media.
// Outside: public/images/Mega-Sumo.jpg. Inside (relay board, Uno, tyres): the megasumo-demo.mp4 bench test.
// Sizes are estimated from those pictures. Wiring follows the pins in github.com/eng-asl/MegaSumo-Nafisa.
const MM = 0.0115; // model units per millimetre
const W = 2.4;
const H = 1.1;
const FRONT_BOTTOM = 1;
const FRONT_TOP = 0.35;
const BACK_BOTTOM = -1;
const BACK_TOP = -0.85;
const SLOPE = Math.atan((FRONT_BOTTOM - FRONT_TOP) / H);
const SLANT = Math.hypot(FRONT_BOTTOM - FRONT_TOP, H);

/** Hand-worn sheet metal: scratches, dull patches and darker edges, for both colour and roughness. */
function wornMetal(forColor: boolean) {
  const random = seeded(41);
  const texture = paint(1024, 560, (c) => {
    c.fillStyle = forColor ? "#868b94" : "#4a4a4a";
    c.fillRect(0, 0, 1024, 560);
    for (let i = 0; i < 14; i++) {
      const x = random() * 1024;
      const y = random() * 560;
      const dull = i % 2 === 1;
      const patch = c.createRadialGradient(x, y, 0, x, y, 120 + random() * 160);
      patch.addColorStop(0, forColor ? (dull ? "rgba(90,92,100,.35)" : "rgba(235,236,240,.3)") : (dull ? "rgba(130,130,130,.5)" : "rgba(30,30,30,.5)"));
      patch.addColorStop(1, "rgba(128,128,128,0)");
      c.fillStyle = patch;
      c.fillRect(0, 0, 1024, 560);
    }
    for (let i = 0; i < 260; i++) {
      const x = random() * 1024;
      const y = random() * 560;
      const length = 20 + random() * 130;
      const angle = random() * Math.PI;
      const dx = Math.cos(angle) * length;
      const dy = Math.sin(angle) * length;
      c.strokeStyle = random() > 0.4 ? "rgba(245,245,245,.28)" : "rgba(40,40,44,.3)";
      c.lineWidth = 0.6 + random() * 1.4;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + dx / 2 + 6, y + dy / 2, x + dx, y + dy);
      c.stroke();
    }
    c.strokeStyle = forColor ? "rgba(60,60,66,.55)" : "rgba(190,190,190,.7)";
    c.lineWidth = 16;
    c.strokeRect(0, 0, 1024, 560);
  }, forColor);
  texture.repeat.set(1 / W, 1 / SLANT);
  texture.offset.set(0.5, 0);
  return texture;
}

/** Shrink-wrap print for an 18650 cell; the red cells carry a pale band. */
const cellSkin = (base: string, band?: string) => {
  const map = paint(512, 256, (c) => {
    c.fillStyle = base;
    c.fillRect(0, 0, 512, 256);
    if (band) {
      c.fillStyle = band;
      c.fillRect(120, 0, 90, 256);
      c.fillRect(376, 0, 90, 256);
    }
    c.fillStyle = band ? "#f6f1ec" : "rgba(40,16,52,.75)";
    for (const x of [30, 286]) {
      c.save();
      c.translate(x, 226);
      c.rotate(-Math.PI / 2);
      c.font = "700 22px Arial, sans-serif";
      c.fillText("Li-ion 18650", 8, 20);
      c.restore();
    }
  });
  return new THREE.MeshStandardMaterial({ map, roughness: 0.38 });
};

const profile = (points: number[][], sides: number) => new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), sides);

export async function createMegasumo(): Promise<Model3D> {
  const [relayBoard, unoBoard] = await Promise.all([loadBoard("relay-4ch"), loadBoard("uno")]);
  await addCopper(relayBoard, "relay-4ch", 84, 70, 0xd9dad6);
  const root = new THREE.Group();
  const { parts, part } = createParts(root);
  const metal = new THREE.MeshStandardMaterial({ map: wornMetal(true), roughnessMap: wornMetal(false), roughness: 1, metalness: 1 });
  const rim = material(0xdadde2, 0.28, 1);
  const panel = material(0x1d1f24, 0.5, 0.2);
  const plastic = material(0x141519, 0.6);
  const dark = material(0x08090b, 0.9);
  const blueBoard = material(0x12389a, 0.5);
  const white = material(0xeeeeee, 0.55);
  const led = new THREE.MeshStandardMaterial({ color: 0x0b5c2c, emissive: 0x2bff7a, emissiveIntensity: 1.6 });
  const purple = cellSkin("#a24fc9");
  const red = cellSkin("#b3141f", "#e9e6e4");
  const blue = cellSkin("#0f66b8");
  const extrude = { depth: 0.035, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 36 };

  // Base plate and back panel
  const chassis = part("chassis", [0, 0, 0], [0, -0.3, 0], [0.35, 1]);
  mesh(box(W, 0.05, FRONT_BOTTOM - BACK_BOTTOM), material(0x7a4526, 0.55, 0.35), chassis, 0, 0.01, 0);
  const backSlope = Math.atan((BACK_TOP - BACK_BOTTOM) / H);
  const back = new THREE.Group();
  back.position.set(0, H / 2, (BACK_BOTTOM + BACK_TOP) / 2);
  back.rotation.x = backSlope;
  chassis.add(back);
  mesh(box(W - 0.12, H - 0.06, 0.035), panel, back);
  // Finger-joint slots, seen on the real laser-cut panels
  for (const x of [-0.85, 0.85]) for (const y of [-0.3, 0, 0.3]) mesh(box(0.06, 0.13, 0.04), dark, back, x, y, 0);

  /** Centres a KiCad board on a part, and returns a group measured in the board's own millimetres. */
  const fit = (board: THREE.Group, parent: THREE.Group, width: number, depth: number) => {
    const space = new THREE.Group();
    space.scale.setScalar(MM);
    space.position.set((-width * MM) / 2, 0, (-depth * MM) / 2);
    space.add(board);
    parent.add(space);
    return space;
  };

  // Drive: a red tyre and a motor at each end
  const drive = part("drive", [0, 0.37, -0.1], [0, 0.08, 0], [0.3, 0.9]);
  const tyre = material(0xd01c22, 0.7);
  const motors: THREE.Object3D[][] = [];
  for (const side of [-1, 1]) {
    const unit = new THREE.Group();
    unit.position.x = side * 0.96;
    unit.rotation.z = (-side * Math.PI) / 2;
    drive.add(unit);
    mesh(profile([[0.25, -0.11], [0.33, -0.11], [0.345, -0.09], [0.345, 0.09], [0.33, 0.11], [0.25, 0.11]], 56), tyre, unit);
    mesh(cylinder(0.255, 0.18, 48), plastic, unit);
    mesh(cylinder(0.07, 0.2), rim, unit);
    for (let i = 0; i < 6; i++) mesh(cylinder(0.035, 0.186, 16), dark, unit, Math.cos((i * Math.PI) / 3) * 0.16, 0, Math.sin((i * Math.PI) / 3) * 0.16);
    mesh(cylinder(0.15, 0.1), plastic, unit, 0, -0.17, 0);
    mesh(cylinder(0.135, 0.4), rim, unit, 0, -0.42, 0);
    mesh(cylinder(0.11, 0.04), plastic, unit, 0, -0.63, 0);
    motors.push([-0.05, 0.05].map((z) => {
      mesh(box(0.012, 0.05, 0.04), rim, unit, 0, -0.67, z);
      return anchor(unit, 0, -0.69, z);
    }));
  }

  // Relay board and Arduino, both real KiCad layouts (scripts/boards)
  const relay = part("relays", [-0.55, 0.8, -0.2], [-0.34, 0.72, 0.1], [0.14, 0.75]);
  const relayMm = fit(relayBoard, relay, 84, 70);
  const uno = part("controller", [0.46, 0.8, -0.2], [0.5, 0.5, 0.5], [0.14, 0.75]);
  const unoMm = fit(unoBoard, uno, 68.6, 53.4);
  mesh(box(16.2, 10.8, 12), rim, unoMm, 1.9, 7, 15.75);
  mesh(box(0.4, 7.6, 8.4), dark, unoMm, -6.3, 7, 15.75);
  mesh(box(3, 3.2, 5.6), white, unoMm, -5, 7, 15.75);

  // Jumper wires stand in the Uno sockets. Power pins are shared, so each one is drawn once.
  const plugs = new Map<string, THREE.Object3D>();
  const pin = (name: string) => {
    const known = plugs.get(name);
    if (known) return known;
    const digital = Number(name);
    const plug = (x: number, z: number) => jumper(unoMm, x, 10.1, z, 1, 9)[0];
    const power = { "5V": 4, GND: 5, VIN: 7 }[name];
    const end = name[0] === "A" ? plug(50.8 + Number(name[1]) * 2.54, 50.8)
      : power ? plug(27.94 + power * 2.54, 50.8)
        : digital > 7 ? plug(18.8 + (17 - digital) * 2.54, 2.54) : plug(45.72 + (7 - digital) * 2.54, 2.54);
    plugs.set(name, end);
    return end;
  };
  const RED = 0xd23a2e;
  const BLACK = 0x1b1c20;
  const links: Link[] = [];
  const join = (from: THREE.Object3D, to: THREE.Object3D, color: number, lift = 0.22, radius = 0.009) => links.push(link(root, from, to, color, lift, radius));

  // Uno to relay inputs: A0, A1 drive the left motor, A2, A3 the right one
  const relayPins = jumper(relayMm, 46, 4.1, 66, 6, 11);
  ["GND", "A0", "A1", "A2", "A3", "5V"].forEach((name, i) => join(pin(name), relayPins[i], [BLACK, 0xe07b1f, 0x3b57c4, 0x8b8f98, 0x2a8d7a, RED][i], 0.16 + i * 0.015));
  // Each motor sits between two relays, so it can turn both ways
  const screw = (channel: number, index: number) => port(relayMm, 10.5 + channel * 17.5 + index * 5.08, 5.2, 5.4, [0, 0, -1]);
  motors.forEach((tabs, side) => tabs.forEach((tab, i) => join(screw(side * 2 + i, 1), tab, i ? BLACK : RED, -0.12, 0.016)));

  const lid = part("chassis", [0, H, 0], [0, 1.15, -0.1], [0.1, 0.75]);
  mesh(box(W, 0.04, FRONT_TOP - BACK_TOP), panel, lid, 0, 0, (FRONT_TOP + BACK_TOP) / 2);

  // Front metal wedge
  const wedge = part("wedge", [0, 0, FRONT_BOTTOM], [0, -0.12, 1], [0.2, 0.85]);
  const plate = new THREE.Group();
  plate.rotation.x = -SLOPE;
  wedge.add(plate);
  const face = new THREE.Shape();
  face.moveTo(-W / 2, 0).lineTo(W / 2, 0).lineTo(W / 2, SLANT).lineTo(-W / 2, SLANT).closePath();
  face.holes.push(circleHole(-0.14, SLANT - 0.29, 0.112), circleHole(0.14, SLANT - 0.29, 0.112));
  mesh(new THREE.ExtrudeGeometry(face, extrude), metal, plate);
  for (const [x, y, surface] of [[-1.05, SLANT - 0.18, rim], [1.05, SLANT - 0.18, rim], [-1.05, 0.16, dark], [1.05, 0.16, dark]] as const) {
    mesh(cylinder(0.055, 0.03, 6), surface, plate, x, y, 0.062).rotation.x = Math.PI / 2;
    mesh(cylinder(0.078, 0.012), rim, plate, x, y, 0.045).rotation.x = Math.PI / 2;
  }

  // Side panels, each with a sensor window; the left one carries the strip of tape
  const sidePanel = () => {
    const shape = new THREE.Shape();
    shape.moveTo(BACK_BOTTOM, 0).lineTo(FRONT_BOTTOM - 0.03, 0).lineTo(FRONT_TOP - 0.03, H).lineTo(BACK_TOP, H).closePath();
    shape.holes.push(circleHole(-0.41, 0.82, 0.095), circleHole(-0.15, 0.82, 0.095));
    return new THREE.ExtrudeGeometry(shape, extrude);
  };
  const left = part("chassis", [-W / 2 + 0.035, 0, 0], [-0.75, 0, 0], [0.22, 0.85]);
  mesh(sidePanel(), panel, left).rotation.y = -Math.PI / 2;
  mesh(box(0.004, 0.13, 0.5), material(0xd8d5cc, 0.85), left, -0.045, 0.42, 0.1).rotation.x = 0.28;
  const right = part("chassis", [W / 2, 0, 0], [0.75, 0, 0], [0.22, 0.85]);
  mesh(sidePanel(), panel, right).rotation.y = -Math.PI / 2;

  // Ultrasonic sensors
  const sensor = (trigger: number) => {
    const unit = new THREE.Group();
    mesh(box(0.56, 0.25, 0.025), blueBoard, unit);
    mesh(box(0.1, 0.04, 0.04), rim, unit, 0, 0.09, 0.03);
    for (const x of [-0.14, 0.14]) {
      mesh(cylinder(0.09, 0.15, 36), rim, unit, x, 0, 0.085).rotation.x = Math.PI / 2;
      mesh(cylinder(0.068, 0.012, 36), dark, unit, x, 0, 0.158).rotation.x = Math.PI / 2;
    }
    for (const x of [-0.2, 0.02, 0.2]) mesh(box(0.07, 0.05, 0.015), dark, unit, x, -0.02, -0.02);
    [RED, 0xe0a83e, 0x3b78c4, BLACK].forEach((color, i) => {
      const x = -0.045 + i * 0.03;
      mesh(box(0.012, 0.1, 0.012), rim, unit, x, -0.16, -0.02);
      mesh(box(0.027, 0.08, 0.027), dark, unit, x, -0.2, -0.02);
      const name = ["5V", String(trigger), String(trigger + 1), "GND"][i];
      join(anchor(unit, x, -0.24, -0.02), pin(name), color, i % 3 ? 0.2 : -0.1);
    });
    return unit;
  };
  const front = part("sensors", [0, 0, FRONT_BOTTOM], [0, 0.22, 0.42], [0.25, 0.9]);
  const tilt = new THREE.Group();
  tilt.rotation.x = -SLOPE;
  front.add(tilt);
  const frontUnit = sensor(2);
  frontUnit.position.set(0, SLANT - 0.29, -0.08);
  tilt.add(frontUnit);
  for (const [side, trigger] of [[-1, 10], [1, 6]]) {
    const holder = part("sensors", [side * (W / 2 - 0.1), 0.82, -0.28], [side * 0.36, 0, 0], [0.3, 0.9]);
    const unit = sensor(trigger);
    unit.rotation.y = (side * Math.PI) / 2;
    holder.add(unit);
  }
  const rear = part("sensors", [0, 0.76, -0.8], [0, -0.1, -0.62], [0.3, 0.9]);
  rear.rotation.x = backSlope;
  const rearUnit = sensor(8);
  rearUnit.rotation.y = Math.PI;
  rear.add(rearUnit);

  // Infrared line sensors, one near each corner, looking down at the white edge of the ring
  const lineUnits = ([["4", 1, 1], ["5", -1, 1], ["A5", 1, -1], ["A4", -1, -1]] as const).map(([name, side, end]) => {
    const holder = part("line", [side * 0.78, 0.1, end * 0.72], [side * 0.14, -0.1, end * 0.2], [0.3, 0.9]);
    mesh(box(0.16, 0.02, 0.37), blueBoard, holder);
    mesh(box(0.12, 0.07, 0.07), dark, holder, 0, -0.045, end * 0.13);
    for (const x of [-0.03, 0.03]) mesh(cylinder(0.02, 0.03, 16), material(x < 0 ? 0x1f2a6b : 0x0a0a0c, 0.25), holder, x, -0.085, end * 0.13);
    mesh(box(0.075, 0.05, 0.075), material(0x2a6fd6, 0.4), holder, 0, 0.035, end * 0.02);
    mesh(cylinder(0.02, 0.012, 16), rim, holder, 0, 0.065, end * 0.02);
    mesh(box(0.06, 0.02, 0.04), dark, holder, 0, 0.02, end * 0.1);
    mesh(box(0.025, 0.015, 0.015), led, holder, 0.05, 0.016, end * -0.06);
    ([["5V", RED], ["GND", BLACK], [name, 0x7cc46a]] as const).forEach(([target, color], i) => {
      mesh(box(0.012, 0.012, 0.08), rim, holder, -0.03 + i * 0.03, 0.02, end * -0.2);
      join(anchor(holder, -0.03 + i * 0.03, 0.02, end * -0.24), pin(target), color, 0.16);
    });
    return holder;
  });

  // Battery cells and their holders
  const can = profile([[0, -0.385], [0.076, -0.385], [0.088, -0.373], [0.088, 0.31], [0.081, 0.322], [0.088, 0.336], [0.088, 0.373], [0.076, 0.385], [0, 0.385]], 32);
  const cell = (surface: THREE.Material) => {
    const item = new THREE.Group();
    mesh(can, surface, item);
    mesh(cylinder(0.072, 0.006, 28), white, item, 0, 0.387, 0);
    mesh(cylinder(0.04, 0.03, 20), rim, item, 0, 0.4, 0);
    mesh(cylinder(0.07, 0.006, 28), rim, item, 0, -0.387, 0);
    return item;
  };
  const packs: THREE.Object3D[][] = [];
  const pack = (x: number, skins: THREE.Material[], direction: number) => {
    const top = H + 0.02;
    const depth = skins.length * 0.195 + 0.06;
    const slot = (index: number) => (index - (skins.length - 1) / 2) * 0.195;
    const holder = part("power", [x, top, -0.25], [direction * 0.3, 1.4, -0.1], [0.04, 0.68]);
    mesh(box(0.96, 0.03, depth), plastic, holder, 0, 0.015, 0);
    for (const end of [-0.465, 0.465]) {
      mesh(box(0.03, 0.24, depth), plastic, holder, end, 0.12, 0);
      skins.forEach((_, index) => {
        mesh(box(0.012, 0.15, 0.11), rim, holder, end - Math.sign(end) * 0.02, 0.12, slot(index));
        // Rivet outside, and a strap that joins each cell to the next
        mesh(cylinder(0.022, 0.01, 16), rim, holder, end + Math.sign(end) * 0.018, 0.12, slot(index)).rotation.z = Math.PI / 2;
        if (index % 2 === (end > 0 ? 0 : 1) && index < skins.length - 1) mesh(box(0.008, 0.035, 0.195), rim, holder, end + Math.sign(end) * 0.019, 0.12, slot(index) + 0.0975);
      });
    }
    // Springs press on the negative end of every cell
    skins.forEach((_, index) => {
      for (let turn = 0; turn < 4; turn++) mesh(new THREE.TorusGeometry(0.045 - turn * 0.006, 0.005, 6, 20), rim, holder, -0.44 + turn * 0.011, 0.13, slot(index)).rotation.y = Math.PI / 2;
    });
    packs.push([anchor(holder, -direction * 0.48, 0.1, depth / 2 - 0.04), anchor(holder, -direction * 0.48, 0.1, -depth / 2 + 0.04)]);
    for (const z of [-depth / 2, depth / 2]) {
      mesh(box(0.96, 0.1, 0.03), plastic, holder, 0, 0.05, z);
      for (const end of [-0.36, 0.36]) mesh(box(0.24, 0.17, 0.03), plastic, holder, end, 0.085, z);
    }
    const cells = part("power", [x, top, -0.25], [direction * 0.3, 1.78, -0.1], [0, 0.72]);
    skins.forEach((surface, index) => {
      const item = cell(surface);
      item.rotation.set(index * 1.3, 0, -Math.PI / 2);
      item.position.set(0, 0.13, slot(index));
      cells.add(item);
    });
    return cells;
  };
  pack(-0.71, [purple, purple, red, red, red], -1);
  const rightCells = pack(0.71, [purple, purple, purple, purple, purple], 1);

  const tower = part("power", [0, H + 0.02, -0.42], [0, 1.75, -0.2], [0, 0.7]);
  for (const y of [0.015, 0.965]) mesh(box(0.44, 0.03, 0.5), plastic, tower, 0, y, 0);
  mesh(box(0.03, 0.98, 0.5), plastic, tower, 0.205, 0.49, 0);
  mesh(box(0.44, 0.98, 0.03), plastic, tower, 0, 0.49, -0.235);
  for (const y of [0.16, 0.82]) mesh(box(0.12, 0.3, 0.03), plastic, tower, 0.15, y, 0.235);
  [blue, purple].forEach((surface, index) => {
    for (const z of [-0.11, 0.12]) {
      const item = cell(surface);
      item.position.set(-0.12 + index * 0.19, 0.47, z);
      tower.add(item);
    }
  });

  // Power switches and the blue USB module behind them
  const switches = part("switches", [0, H + 0.02, 0.2], [0, 1.28, 0.2], [0.06, 0.72]);
  for (const x of [-0.105, 0.105]) {
    mesh(box(0.19, 0.25, 0.16), plastic, switches, x, 0.125, 0);
    mesh(box(0.12, 0.17, 0.04), dark, switches, x, 0.13, 0.085).rotation.x = 0.16;
    mesh(box(0.012, 0.05, 0.006), white, switches, x, 0.175, 0.114);
    mesh(new THREE.TorusGeometry(0.02, 0.005, 8, 20), white, switches, x, 0.085, 0.104).castShadow = false;
  }
  // Batteries to the switches, then one feed to the relay board and one to the Uno
  const tab = (x: number, y: number) => anchor(switches, x, y, -0.08);
  packs.forEach(([plus, minus], i) => {
    const x = i ? 0.105 : -0.105;
    join(plus, tab(x, 0.08), RED, 0.12, 0.016);
    join(minus, i ? anchor(uno, 0.1, 0.1, 0.28) : screw(0, 0), BLACK, 0.1, 0.016);
  });
  join(tab(-0.105, 0.16), screw(0, 2), RED, 0.1, 0.016);
  join(tab(0.105, 0.16), pin("VIN"), RED, 0.1, 0.012);
  mesh(box(0.2, 0.18, 0.1), blueBoard, switches, 0, 0.27, -0.14);
  mesh(box(0.11, 0.14, 0.05), rim, switches, 0, 0.42, -0.14);

  return {
    root,
    parts,
    links,
    anchors: {
      wedge: anchor(plate, -0.1, 0.42, 0.05),
      sensors: anchor(frontUnit, 0.14, 0.06, 0.17),
      line: anchor(lineUnits[1], 0, 0.06, 0),
      power: anchor(rightCells, 0.3, 0.2, 0),
      switches: anchor(switches, 0.16, 0.22, 0.09),
      relays: anchor(relay, -0.4, 0.16, 0.1),
      controller: anchor(uno, 0.34, 0.06, 0),
      drive: anchor(drive, -0.96, 0.3, 0.12)
    },
    view: { yaw: 0.52, turn: 0.22, closed: 7.4, open: 10.6, pitch: 0.4, lookClosed: 0.85, lookOpen: 1.5, floor: -0.36 }
  };
}
