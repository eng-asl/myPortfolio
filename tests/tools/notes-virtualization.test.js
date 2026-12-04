import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { register } from "node:module";
import { virtualboxGuestToolsNote } from "../../data/notes/virtualization/virtualbox-guest-tools.ts";

register("../../scripts/ts-loader.mjs", import.meta.url);
const {
  virtualizationFolder,
  getAllVirtualizationNotes,
  getVirtualizationNote,
  getVirtualizationNotesAsPostSummaries
} = await import("../../data/notes/virtualization/index.ts");

const read = (filePath) => readFileSync(filePath, "utf8");

test("Virtualization owns one VirtualBox Guest Tools article outside Security", () => {
  assert.equal(virtualizationFolder.slug, "virtualization");
  assert.equal(virtualizationFolder.title, "Virtualization");
  assert.deepEqual(virtualizationFolder.notes.map((note) => note.slug), ["virtualbox-guest-tools"]);
  assert.deepEqual(getAllVirtualizationNotes(), [virtualboxGuestToolsNote]);
  assert.equal(getVirtualizationNote("virtualbox-guest-tools"), virtualboxGuestToolsNote);
  assert.deepEqual(getVirtualizationNotesAsPostSummaries().map((post) => post.href), [
    "/notes/virtualization/virtualbox-guest-tools/"
  ]);
});

test("Guest tools are explained first, then installed for each platform", () => {
  const { parts, diagrams, inspectors, references } = virtualboxGuestToolsNote;
  assert.deepEqual(parts.map(part => part.id), ["guest-tools", "virtualbox", "vmware"]);
  assert.equal(parts.some(part => part.takeaway), false);
  assert.deepEqual([diagrams, inspectors, references], [[], {}, []]);
  const commands = part => part.blocks
    .filter(block => block.type === "terminal")
    .flatMap(block => block.terminal.lines.map(line => line.text));
  assert.equal(parts.flatMap(part => part.blocks).filter(block => block.type === "terminal").length, 4);
  assert.ok(commands(parts[1]).includes("sudo sh ./VBoxLinuxAdditions.run"));
  assert.ok(commands(parts[2]).includes("sudo apt install open-vm-tools-desktop"));
});

test("Virtualization routes and discovery surfaces are registered", () => {
  assert.ok(existsSync("app/notes/virtualization/page.tsx"));
  assert.ok(existsSync("app/notes/virtualization/[slug]/page.tsx"));
  for (const page of ["app/notes/page.tsx", "app/ar/notes/page.tsx"]) {
    assert.match(read(page), /<NotesLanding /);
  }
  assert.match(read("components/notes/NotesLanding.tsx"), /getVirtualizationNotesAsPostSummaries/);
  assert.match(read("app/api/search/route.ts"), /getAllVirtualizationNotes/);
  assert.match(read("app/notes/topics/[topic]/page.tsx"), /getVirtualizationNotesAsPostSummaries/);
  assert.match(read("app/sitemap.js"), /notes\/virtualization/);
  assert.match(read("scripts/generate-ai-artifacts.mjs"), /publicNotesDir, "virtualization"/);
});
