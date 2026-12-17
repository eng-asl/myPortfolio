import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { register } from "node:module";

register("../../scripts/ts-loader.mjs", import.meta.url);
const { getSecurityFolder } = await import("../../data/notes/security/index.ts");
const folder = getSecurityFolder("active-directory");

test("Active Directory follows the foundations reading order", () => {
  assert.deepEqual(folder?.notes.map(note => note.slug), ["architecture", "authentication", "ldap"]);
  for (const note of folder.notes) {
    assert.equal(note.folderSlug, folder.slug);
    assert.equal(note.folderTitle, folder.title);
    assert.doesNotMatch(JSON.stringify(note), /view large|alt text|#note|note for agent|image-\d+\.png/i);
    assert.ok(note.parts.some(part => part.blocks.some(block => block.type === "comparison-table")));
  }
});

test("Every AD figure is embedded in its own section with wide and narrow versions", () => {
  for (const note of folder.notes) {
    const ids = note.parts.flatMap(part => part.diagramIds);
    assert.deepEqual(ids, note.diagrams.map(d => d.id));
    assert.equal(new Set(ids).size, ids.length);
    for (const d of note.diagrams) {
      assert.ok(note.parts.find(p => p.id === d.partId)?.diagramIds.includes(d.id));
      assert.ok(d.alt && d.title);
      for (const [src, width] of [[d.imageSrc, 900], [d.mobileImageSrc, 390]]) {
        const svg = readFileSync("public" + src, "utf8");
        assert.ok(svg.includes('width="' + width + '"') && svg.includes("#fcfcfa"), src);
      }
    }
  }
});
