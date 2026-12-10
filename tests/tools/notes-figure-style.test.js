import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { register } from "node:module";
import sharp from "sharp";

register("../../scripts/ts-loader.mjs", import.meta.url);
const { getAllSecurityNotes } = await import("../../data/notes/security/index.ts");
const { rmsPeakAverageNote } = await import("../../data/notes/electronics/rms-peak-average.ts");
const notes = [...getAllSecurityNotes().filter(n => ["ftp", "smtp", "imap-pop3"].includes(n.slug)), rmsPeakAverageNote];

test("Legacy protocol illustrations and waveform charts use scalable, narrow-screen layouts", async () => {
  const diagrams = notes.flatMap(n => n.diagrams).filter(d => d.imageSrc);
  assert.equal(diagrams.length, 10);
  for (const d of diagrams) {
    assert.equal(d.swapPath, "public" + d.imageSrc);
    assert.match(d.imageSrc, /\.svg$/);
    assert.match(d.mobileImageSrc, /-mobile\.svg$/);
    for (const src of [d.imageSrc, d.mobileImageSrc]) {
      const svg = readFileSync("public" + src);
      const {width, height} = await sharp(svg).metadata();
      assert.ok(width && height && svg.includes("#fcfcfa") && svg.includes("#192535"), src);
      assert.equal(width, src === d.mobileImageSrc ? 390 : 900);
    }
  }
});

test("The comparison and reference sheet share the two mode diagrams", () => {
  const ftp = notes.find(n => n.slug === "ftp");
  const sheet = readFileSync("public" + ftp.overviewSheetImage, "utf8");
  for (const id of ["ftp-two-channels", "ftp-active-mode", "ftp-passive-mode", "ftp-quick-facts"]) {
    const {swapPath} = ftp.diagrams.find(d => d.id === id);
    assert.ok(sheet.includes(readFileSync(swapPath, "utf8").split("\n").slice(2, -2).join("\n")), id);
  }
});
