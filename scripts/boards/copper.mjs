// Draws the top copper of each board as a small transparent picture, so the tracks show under the solder mask.
// First: kicad-cli pcb export svg -l F.Cu --mode-single --page-size-mode 2 --exclude-drawing-sheet --black-and-white --drill-shape-opt 0 -o <name>-cu.svg <name>.kicad_pcb
// Then:  node scripts/boards/copper.mjs <folder with the SVG files>
import { readFileSync } from "node:fs";
import sharp from "sharp";

const source = process.argv[2];
for (const name of ["asl-node", "lock-hmi", "lock-ecu", "relay-4ch"]) {
  const svg = readFileSync(`${source}/${name}-cu.svg`);
  const flat = await sharp(svg, { density: 330 }).resize({ width: 1400 }).flatten({ background: "#fff" }).greyscale().negate().toBuffer({ resolveWithObject: true });
  const { width, height } = flat.info;
  const alpha = await sharp(flat.data, flat.info.format === "raw" ? { raw: { width, height, channels: flat.info.channels } } : {}).extractChannel(0).raw().toBuffer();
  const file = decodeURIComponent(new URL(`../../public/models/${name}-copper.webp`, import.meta.url).pathname.replace(/^\/(\w:)/, "$1"));
  const info = await sharp({ create: { width, height, channels: 3, background: "#fff" } })
    .joinChannel(alpha, { raw: { width, height, channels: 1 } })
    .webp({ quality: 60, alphaQuality: 70 })
    .toFile(file);
  console.log(name, width, height, Math.round(info.size / 1024), "KB");
}
