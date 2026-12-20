// Turns KiCad's GLB exports into small web files.
// node scripts/boards/optimize.mjs <folder with the exported GLBs>
import { statSync } from "node:fs";
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { dedup, flatten, join, meshopt, prune, simplify, weld } from "@gltf-transform/functions";
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from "meshoptimizer";

const source = process.argv[2];
const output = new URL("../../public/models/", import.meta.url);

// Solder mask colours (linear RGB), and the parts the pages move or label on their own.
const boards = {
  "asl-node": { mask: [0.008, 0.07, 0.045], keep: /^U1$/ },
  "lock-hmi": { mask: [0.006, 0.05, 0.13], keep: /^$/ },
  "lock-ecu": { mask: [0.006, 0.05, 0.13], keep: /^$/ },
  "relay-4ch": { mask: [0.72, 0.73, 0.71], silk: [0.03, 0.03, 0.03], keep: /^$/ },
  uno: { mask: [0.004, 0.1, 0.16], keep: /^$/ }
};

const near = (a, b) => a.every((value, i) => Math.abs(value - b[i]) < 0.015);
const KICAD = { mask: [0.08, 0.2, 0.14], silk: [1, 1, 1], body: [0.42, 0.45, 0.29], gold: [0.7, 0.61, 0] };

function finish(material, { mask, silk }) {
  const color = material.getBaseColorFactor().slice(0, 3);
  const set = (rgb, metallic, roughness) => material.setBaseColorFactor([...rgb, 1]).setMetallicFactor(metallic).setRoughnessFactor(roughness).setAlphaMode("OPAQUE");
  if (near(color, KICAD.mask)) return set(mask, 0.1, 0.42);
  if (near(color, KICAD.silk)) return set(silk ?? [0.85, 0.85, 0.82], 0, 0.7);
  if (near(color, KICAD.body)) return set([0.3, 0.27, 0.14], 0, 0.8);
  if (near(color, KICAD.gold)) return set([0.83, 0.56, 0.2], 1, 0.32);
  const [r, g, b] = color;
  const spread = Math.max(r, g, b) - Math.min(r, g, b);
  const gold = r > 0.6 && g > 0.4 && b < 0.3;
  const bare = spread < 0.2 && r > 0.35;
  return set(color, gold || bare ? 1 : 0, gold || bare ? 0.3 : 0.5);
}

await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.decoder": MeshoptDecoder, "meshopt.encoder": MeshoptEncoder });

for (const [name, board] of Object.entries(boards)) {
  const document = await io.read(`${source}/${name}.glb`);
  const root = document.getRoot();
  root.listMaterials().forEach((material) => finish(material.setName(""), board));
  // KiCad names the parent after the part; carry that name down to the mesh before flattening.
  const owner = (node) => {
    for (let item = node; item; item = item.getParentNode()) if (/^[A-Z]+\d*$/.test(item.getName())) return item.getName();
    return "";
  };
  const names = new Map(root.listNodes().map((node) => [node, node.getMesh() ? owner(node) : ""]));
  for (const [node, part] of names) node.setName(board.keep.test(part) ? part : "");
  root.listMeshes().forEach((item) => item.setName(""));
  await document.transform(
    dedup(), flatten(), join({ keepNamed: true }), weld(),
    simplify({ simplifier: MeshoptSimplifier, ratio: 0.35, error: 0.0006 }),
    prune(), meshopt({ encoder: MeshoptEncoder, level: "high" })
  );
  const file = new URL(`${name}.glb`, output);
  await io.write(decodeURIComponent(file.pathname.replace(/^\/(\w:)/, "$1")), document);
  const named = root.listNodes().map((node) => node.getName()).filter(Boolean);
  console.log(name, Math.round(statSync(file).size / 1024), "KB", "meshes", root.listMeshes().length, [...new Set(named)].join(" "));
}
