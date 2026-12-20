import * as THREE from "three";
import { addCopper, anchor, box, createParts, cylinder, jumper, link, loadBoard, material, mesh, paint, port, roundedRect, slab, wordmark, type Model3D } from "./modelKit";

// A concept device, not a product. The board is a real KiCad layout (scripts/boards), so the case is sized from it.
const BOARD = { w: 84, d: 56, inset: 4 };
const MM = 2.3 / BOARD.w; // model units per millimetre
const W = 2.7;
const D = 1.84;
const WALL = 0.66;
const CORNERS = [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const;

const INK = "#07080a";
const GOLD = "#e0a83e";
const PAPER = "#f3f1ea";
const GREY = "#a4a8b2";
const FONT = "Arial, sans-serif";

/** The small screen on the lid shows the same reading as the web page. */
const deviceScreen = () => paint(1024, 560, (c) => {
  c.fillStyle = INK;
  c.fillRect(0, 0, 1024, 560);
  c.fillStyle = GOLD;
  c.font = `800 84px ${FONT}`;
  c.fillText("ASL", 70, 130);
  c.fillStyle = "#4fd18b";
  c.beginPath();
  c.arc(800, 100, 14, 0, 7);
  c.fill();
  c.font = `500 40px ${FONT}`;
  c.fillText("Wi-Fi", 834, 114);
  c.fillStyle = PAPER;
  c.font = `700 220px ${FONT}`;
  c.fillText("24.6 °C", 64, 370);
  c.fillStyle = GREY;
  c.font = `500 46px ${FONT}`;
  c.fillText("Room sensor", 74, 480);
});

const dashboard = () => paint(1600, 1000, (c) => {
  const text = (value: string, x: number, y: number, size: number, color = PAPER, weight = 600) => {
    c.fillStyle = color;
    c.font = `${weight} ${size}px ${FONT}`;
    c.fillText(value, x, y);
  };
  const panel = (x: number, y: number, w: number, h: number) => {
    c.fillStyle = "#171a20";
    c.beginPath();
    c.roundRect(x, y, w, h, 18);
    c.fill();
  };
  c.fillStyle = "#0d0f13";
  c.fillRect(0, 0, 1600, 1000);
  text("ASL", 60, 108, 64, GOLD, 800);
  text("My devices", 220, 106, 48);
  c.fillStyle = "#4fd18b";
  c.beginPath();
  c.arc(1330, 90, 14, 0, 7);
  c.fill();
  text("Online", 1362, 106, 44, "#4fd18b");
  panel(50, 170, 960, 560);
  text("Room temperature", 100, 250, 42, GREY, 500);
  text("24.6 °C", 100, 370, 112, PAPER, 700);
  c.strokeStyle = "#2b303a";
  c.lineWidth = 3;
  for (const y of [470, 560, 650]) {
    c.beginPath();
    c.moveTo(100, y);
    c.lineTo(960, y);
    c.stroke();
  }
  c.strokeStyle = GOLD;
  c.lineWidth = 9;
  c.lineJoin = "round";
  c.beginPath();
  [640, 628, 634, 600, 566, 572, 528, 506, 518, 490, 498].forEach((y, i) => c.lineTo(100 + i * 86, y));
  c.stroke();
  panel(1050, 170, 500, 265);
  text("Output", 1100, 250, 42, GREY, 500);
  text("ON", 1100, 370, 88, PAPER, 700);
  c.fillStyle = GOLD;
  c.beginPath();
  c.roundRect(1350, 305, 150, 76, 38);
  c.fill();
  c.fillStyle = INK;
  c.beginPath();
  c.arc(1462, 343, 29, 0, 7);
  c.fill();
  panel(1050, 465, 500, 265);
  text("Firmware", 1100, 545, 42, GREY, 500);
  text("Up to date", 1100, 655, 70, PAPER, 700);
  panel(50, 770, 1500, 180);
  text("Settings", 100, 880, 48);
  text("Wi-Fi", 480, 880, 44, GREY, 500);
  text("Alerts", 760, 880, 44, GREY, 500);
  text("Users", 1050, 880, 44, GREY, 500);
});

/** The same readings in the mobile app. */
const mobileApp = () => paint(760, 1560, (c) => {
  const text = (value: string, x: number, y: number, size: number, color = PAPER, weight = 600) => {
    c.fillStyle = color;
    c.font = `${weight} ${size}px ${FONT}`;
    c.fillText(value, x, y);
  };
  const panel = (y: number, h: number) => {
    c.fillStyle = "#171a20";
    c.fillRect(40, y, 680, h);
  };
  c.fillStyle = "#0d0f13";
  c.fillRect(0, 0, 760, 1560);
  text("ASL", 50, 160, 66, GOLD, 800);
  text("Online", 540, 156, 46, "#4fd18b");
  panel(220, 560);
  text("Room temperature", 80, 300, 46, GREY, 500);
  text("24.6 °C", 80, 440, 130, PAPER, 700);
  c.strokeStyle = GOLD;
  c.lineWidth = 9;
  c.lineJoin = "round";
  c.beginPath();
  [700, 690, 696, 664, 634, 640, 600, 582, 592, 566, 574].forEach((y, i) => c.lineTo(84 + i * 59, y));
  c.stroke();
  panel(820, 230);
  text("Output", 80, 900, 46, GREY, 500);
  text("ON", 80, 1000, 86, PAPER, 700);
  c.fillStyle = GOLD;
  c.fillRect(500, 900, 170, 84);
  c.fillStyle = INK;
  c.fillRect(594, 910, 66, 64);
  panel(1090, 230);
  text("Firmware", 80, 1170, 46, GREY, 500);
  text("Up to date", 80, 1270, 76, PAPER, 700);
  text("Home", 90, 1460, 44, GOLD);
  text("Alerts", 320, 1460, 44, GREY, 500);
  text("Settings", 540, 1460, 44, GREY, 500);
});

const moduleLabel = () => paint(640, 560, (c) => {
  c.fillStyle = "#b9bdc4";
  c.fillRect(0, 0, 640, 560);
  c.fillStyle = "#3b3e45";
  c.font = `700 74px ${FONT}`;
  c.fillText("ESP32", 60, 170);
  c.fillText("WROOM-32E", 60, 260);
  c.font = `500 46px ${FONT}`;
  c.fillText("Wi-Fi + Bluetooth", 62, 350);
});

const screenMaterial = (map: THREE.Texture) => new THREE.MeshStandardMaterial({ color: 0, emissive: 0xffffff, emissiveMap: map, roughness: 0.3 });

export async function createAslDevice(): Promise<Model3D> {
  const pcb = await loadBoard("asl-node");
  await Promise.all([addCopper(pcb, "asl-node", BOARD.w, BOARD.d, 0x14613f), wordmark(pcb, 62, 1.6, 51.5, 6.5, "#f1efe8")]);
  const root = new THREE.Group();
  const { parts, part } = createParts(root);
  const shell = material(0xc9c5bb, 0.62);
  const shellInside = material(0xa9a59b, 0.75);
  const gold = material(0xd9a441, 0.28, 1);
  const black = material(0x141519, 0.5);

  // Case: standoffs sit under the board's own mounting holes
  const base = part("case", [0, 0, 0], [0, -0.35, 0], [0.15, 0.9]);
  mesh(slab(roundedRect(new THREE.Shape(), W, D, 0.2), 0.07), shell, base);
  const wall = roundedRect(new THREE.Shape(), W, D, 0.2);
  wall.holes.push(roundedRect(new THREE.Path(), W - 0.14, D - 0.14, 0.14));
  mesh(slab(wall, WALL), shell, base);
  for (const [x, z] of CORNERS) {
    const standX = x * (BOARD.w / 2 - BOARD.inset) * MM;
    const standZ = z * (BOARD.d / 2 - BOARD.inset) * MM;
    mesh(cylinder(0.085, 0.13), shellInside, base, standX, 0.13, standZ);
    mesh(cylinder(0.045, 0.02), gold, base, standX, 0.2, standZ);
  }
  // Openings for the USB-C port and the two screw terminals
  mesh(box(0.34, 0.16, 0.03), black, base, 0, 0.3, D / 2 - 0.008);
  for (const [z, size] of [[17, 17], [34.5, 12]]) mesh(box(0.03, 0.3, size * MM), black, base, -W / 2 + 0.008, 0.38, (z - BOARD.d / 2) * MM);

  // Board, measured in its own millimetres
  const boardSpace = (parent: THREE.Group) => {
    const space = new THREE.Group();
    space.scale.setScalar(MM);
    space.position.set((-BOARD.w * MM) / 2, 0, (-BOARD.d * MM) / 2);
    parent.add(space);
    return space;
  };
  const board = part("board", [0, 0.2, 0], [0, 0.35, 0], [0.08, 0.85]);
  const boardMm = boardSpace(board);
  boardMm.add(pcb);
  const radio = part("firmware", [0, 0.2, 0], [0, 0.82, 0.1], [0.12, 0.92]);
  const radioMm = boardSpace(radio);
  pcb.updateMatrixWorld(true);
  const modules: THREE.Object3D[] = [];
  pcb.traverse((item) => { if (/^U1(_\d+)?$/.test(item.name)) modules.push(item); });
  for (const item of modules) if (!modules.includes(item.parent!)) radioMm.attach(item);
  const label = mesh(new THREE.PlaneGeometry(14.4, 12.6), new THREE.MeshStandardMaterial({ map: moduleLabel(), metalness: 0.5, roughness: 0.4 }), radioMm, 50, 4.82, 16.4);
  label.rotation.x = -Math.PI / 2;

  // Lid and its display, wired to the board's display header
  const lid = part("case", [0, WALL, 0], [0, 1.22, -0.16], [0, 0.8]);
  mesh(slab(roundedRect(new THREE.Shape(), W, D, 0.2), 0.12, 0.04), shell, lid);
  mesh(slab(roundedRect(new THREE.Shape(), 1.9, 1.08, 0.08), 0.02, 0.006), material(0x07080a, 0.12), lid, 0, 0.113, 0);
  const display = mesh(new THREE.PlaneGeometry(1.74, 0.95), screenMaterial(deviceScreen()), lid, 0, 0.136, 0);
  display.rotation.x = -Math.PI / 2;
  display.castShadow = false;
  for (const [x, z] of CORNERS) {
    mesh(cylinder(0.055, 0.02), gold, lid, x * 1.2, 0.12, z * 0.76);
    mesh(cylinder(0.026, 0.004, 6), black, lid, x * 1.2, 0.131, z * 0.76);
  }
  await wordmark(lid, 0, 0.123, 0.725, 0.24, "#8a5f12");
  // Display cable: one connector on the board header, one under the lid
  const boardEnds = jumper(boardMm, 79, 4.1, 11, 4, 11, "z");
  const underLid = new THREE.Group();
  underLid.scale.setScalar(MM);
  underLid.position.set(0.8, -0.005, -0.3);
  underLid.rotation.x = Math.PI;
  lid.add(underLid);
  const lidEnds = jumper(underLid, 0, 0, -7.62, 4, 8, "z");
  const links = [0x1b1c20, 0xd23a2e, 0xe0a83e, 0x3b78c4].map((color, i) => link(root, boardEnds[i], lidEnds[3 - i], color, 0.08, 0.016));
  // Wires from outside into the two screw terminals
  const outside: [number, number][] = [[12, 0xd23a2e], [17.08, 0x7cc46a], [22.16, 0x1b1c20], [32, 0xd23a2e], [37.08, 0x1b1c20]];
  links.push(...outside.map(([z, color], i) => link(root, port(boardMm, 5.6, 5.2, z, [-1, 0, 0]), port(base, -2.3, -0.28, -0.75 + i * 0.12 + (i > 2 ? 0.3 : 0), [1, 0, 0]), color, 0.2, 0.026)));

  // The web page and the mobile app, standing behind the device
  const web = part("web", [0, 1.0, -1.35], [0, 1.75, -0.35], [0, 0.8]);
  const tablet = new THREE.Group();
  tablet.rotation.x = -0.2;
  tablet.position.x = -0.42;
  web.add(tablet);
  const back = mesh(slab(roundedRect(new THREE.Shape(), 2.5, 1.62, 0.1), 0.06, 0.015), black, tablet);
  back.rotation.x = Math.PI / 2;
  mesh(new THREE.PlaneGeometry(2.34, 1.4625), screenMaterial(dashboard()), tablet, 0, 0, 0.064).castShadow = false;
  const phone = new THREE.Group();
  phone.rotation.set(-0.2, -0.12, 0);
  phone.position.set(1.32, -0.05, 0.12);
  web.add(phone);
  const phoneBack = mesh(slab(roundedRect(new THREE.Shape(), 0.78, 1.52, 0.09), 0.06, 0.015), black, phone);
  phoneBack.rotation.x = Math.PI / 2;
  mesh(new THREE.PlaneGeometry(0.7, 1.437), screenMaterial(mobileApp()), phone, 0, 0, 0.064).castShadow = false;

  return {
    root,
    parts,
    links,
    anchors: {
      case: anchor(lid, -1.35, 0.08, 0.3),
      board: anchor(board, -1.15, 0.06, 0.62),
      firmware: anchor(radioMm, 60, 4, 14),
      web: anchor(tablet, -1.25, 0.2, 0.06)
    },
    view: { yaw: -0.42, turn: -0.1, closed: 7.4, open: 10.2, pitch: 0.42, lookClosed: 0.75, lookOpen: 1.5, floor: -0.36 }
  };
}
