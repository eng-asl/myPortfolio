import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { register } from "node:module";
import { virtualboxGuestToolsNote } from "../../data/notes/virtualization/virtualbox-guest-tools.ts";
import { publicImageManifest } from "../../data/public-image-manifest.generated.ts";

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

test("VirtualBox article preserves the guest reinstall workflow", () => {
  assert.equal(virtualboxGuestToolsNote.title, "VirtualBox Guest Tools on Linux");
  assert.deepEqual(virtualboxGuestToolsNote.parts.map((part) => part.id), [
    "guest-tools", "reinstall", "verify", "troubleshooting"
  ]);
  const reinstall = virtualboxGuestToolsNote.parts.find((part) => part.id === "reinstall");
  const terminal = reinstall.blocks.find((block) => block.type === "terminal").terminal;
  assert.equal(terminal.environment, "LINUX");
  assert.deepEqual(terminal.lines.map((line) => line.text), [
    "sudo apt update",
    "sudo apt install --reinstall virtualbox-guest-x11 -y",
    "sudo reboot"
  ]);
  assert.match(JSON.stringify(virtualboxGuestToolsNote), /inside the Linux guest/i);
  assert.match(JSON.stringify(virtualboxGuestToolsNote), /does not override a disabled Shared Clipboard/i);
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

test("VirtualBox embeds its accessible integration diagram", () => {
  const id = "virtualbox-guest-integration";
  const src = "/media/notes/virtualization/virtualbox-guest-tools/guest-tools-integration.webp";
  const diagram = virtualboxGuestToolsNote.diagrams.find((item) => item.id === id);
  const section = virtualboxGuestToolsNote.parts.find((part) => part.id === "guest-tools");
  assert.ok(diagram);
  assert.equal(diagram.partId, section.id);
  assert.equal(diagram.imageSrc, src);
  assert.equal(diagram.swapPath, `public${src}`);
  assert.ok(diagram.alt.length > 40);
  assert.ok(section.blocks.some((block) => block.type === "diagram-embed" && block.diagramIds.includes(id)));
  const image = readFileSync(diagram.swapPath);
  assert.equal(image.toString("ascii", 0, 4), "RIFF");
  assert.equal(image.toString("ascii", 8, 12), "WEBP");
  assert.ok(publicImageManifest[src]?.webp.length);
});
