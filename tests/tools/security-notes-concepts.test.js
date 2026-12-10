import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { register } from "node:module";
import sharp from "sharp";

register("../../scripts/ts-loader.mjs", import.meta.url);

const pivotPath = "data/notes/security/post-exploitation/pivoting-lateral-movement.ts";
const cvePath = "data/notes/security/vulnerability-management/understanding-cve.ts";
const pivotModule = existsSync(pivotPath) ? await import(`../../${pivotPath}`) : null;
const cveModule = existsSync(cvePath) ? await import(`../../${cvePath}`) : null;
const { getAllSecurityFolders, getSecurityNote } = await import("../../data/notes/security/index.ts");
const { metasploitNote } = await import("../../data/notes/security/metasploit/framework.ts");
const { publicImageManifest } = await import("../../data/public-image-manifest.generated.ts");

test("Security registers standalone post-exploitation and vulnerability-management folders", () => {
  assert.ok(pivotModule, "Missing the Pivoting & Lateral Movement note module");
  assert.ok(cveModule, "Missing the Understanding CVE note module");
  const folders = getAllSecurityFolders();
  assert.ok(folders.some((folder) => folder.slug === "post-exploitation"));
  assert.ok(folders.some((folder) => folder.slug === "vulnerability-management"));
  assert.equal(
    getSecurityNote("post-exploitation", "pivoting-lateral-movement"),
    pivotModule.pivotingLateralMovementNote
  );
  assert.equal(
    getSecurityNote("vulnerability-management", "understanding-cve"),
    cveModule.understandingCveNote
  );
});

test("Pivoting note separates route creation from lateral access", () => {
  assert.ok(pivotModule);
  const note = pivotModule.pivotingLateralMovementNote;
  assert.equal(note.title, "Pivoting & Lateral Movement");
  assert.deepEqual(note.parts.map(part => part.id), ["mental-model", "pivot-path", "lateral-movement"]);
  assert.match(JSON.stringify(note), /Pivot Host/);
  assert.match(JSON.stringify(note), /access to a second host/i);
  assert.ok(note.parts.every(part => part.blocks.every(block => block.type !== "terminal")));
});

test("The introductory reading order separates analysis from Windows internals", () => {
  const intro = getSecurityNote("malware-lab", "introduction-to-malware-analysis");
  assert.deepEqual(intro.parts.map(p => p.id), ["fundamentals", "malware-types", "analysis-types", "detection-methods", "analysis-detection-prevention", "antivirus-results"]);
  assert.deepEqual(intro.diagrams.map(d => d.id), [
    "common-malware-types", "virus-file-infection", "worm-network",
    "analysis-branches", "detection-methods", "detection-outcomes"
  ]);
  const windows = getSecurityNote("malware-lab", "callback-execution");
  assert.deepEqual(windows.parts.map(p => p.id), ["pe-format", "virtual-memory", "imports", "entry-point", "permissions", "callback-meaning", "xor"]);
  assert.equal(windows.parts.flatMap(p => p.blocks).filter(b => b.type === "xor-lab").length, 1);
  assert.doesNotMatch(JSON.stringify(getAllSecurityFolders()), /loader-analysis/);
});

test("The report follows the seven headings and distinguishes missing coverage", () => {
  const report = getSecurityNote("footprinting", "nmap");
  assert.deepEqual(report.parts.map(p => p.id), ["host-discovery", "tcp-scans", "ports", "timing", "packets", "output", "target"]);
  for (const extension of [".nmap", ".xml", ".gnmap"]) assert.ok(JSON.stringify(report).includes(extension));
  for (const i of [3, 4, 6]) assert.match(report.parts[i].intro, /handwritten/);
});

test("Every diagram belongs to its section and original artwork keeps one composition", () => {
  const notes = getAllSecurityFolders().flatMap(f => f.notes).filter(n => ["introduction-to-malware-analysis", "callback-execution", "nmap", "pivoting-lateral-movement"].includes(n.slug));
  for (const note of notes) {
    assert.ok(note.diagrams.length);
    for (const diagram of note.diagrams) {
      const part = note.parts.find(p => p.id === diagram.partId);
      assert.ok(part.diagramIds.includes(diagram.id));
      assert.ok(part.blocks.some(b => b.type === "diagram-embed" && b.diagramIds.includes(diagram.id)));
      assert.ok(diagram.alt.length > 40);
      if (note.slug === "introduction-to-malware-analysis") {
        assert.match(diagram.imageSrc, /\.png$/);
        assert.ok(existsSync(diagram.swapPath));
        assert.equal(diagram.mobileImageSrc, undefined);
        continue;
      }
      for (const src of [diagram.imageSrc, diagram.mobileImageSrc]) {
        assert.ok(src && existsSync("public" + src), String(src));
        assert.match(readFileSync("public" + src, "utf8"), /viewBox=/);
      }
    }
  }
});

test("CVE note explains the ecosystem without equating identifiers and exploits", () => {
  assert.ok(cveModule);
  const note = cveModule.understandingCveNote;
  assert.deepEqual(note.parts.map(part => part.id), ["memory-map", "cve-basics", "research-sources"]);
  assert.equal(note.parts[0].title, "Must Memorize: Five Systems, Five Questions");
  assert.equal(note.parts[0].blocks[1].rows.length, 5);
  assert.deepEqual(Object.keys(note.inspectors), []);
  assert.doesNotMatch(JSON.stringify(note), /\u2014|View Large|cve-concepts/);
  assert.match(note.parts[2].intro, /SearchSploit/);
  const switcher = note.parts[0].blocks[0];
  assert.equal(switcher.type, "diagram-language-switcher");
  assert.equal(switcher.defaultLanguage, "ar");
  assert.equal(switcher.arabicDiagramId, "cve-memory-ar");
  assert.equal(switcher.englishDiagramId, "cve-memory-en");
});

for (const [id, src] of [
  ["cve-memory-ar", "/media/notes/security/vulnerability-management/understanding-cve/cve-memory-ar.webp"],
  ["cve-memory-en", "/media/notes/security/vulnerability-management/understanding-cve/cve-memory-en.webp"]
]) {
  test(`${id} is a project-owned bilingual memory diagram`, () => {
    const diagram = cveModule.understandingCveNote.diagrams.find((item) => item.id === id);
    assert.ok(diagram);
    assert.equal(diagram.imageSrc, src);
    assert.equal(diagram.swapPath, `public${src}`);
    const image = readFileSync(diagram.swapPath);
    assert.equal(image.toString("ascii", 0, 4), "RIFF");
    assert.equal(image.toString("ascii", 8, 12), "WEBP");
    assert.ok(publicImageManifest[src]?.webp.length);
  });
}

test("the language switcher is Arabic-first and exposes a visible English choice", () => {
  const component = readFileSync("components/notes/DiagramLanguageSwitcher.tsx", "utf8");
  assert.match(component, /useState<DiagramLanguage>\(defaultLanguage\)/);
  assert.match(component, />العربية</);
  assert.match(component, />English</);
  assert.match(component, /aria-pressed/);
});

test("note article cards use the available reading column and diagrams do not force horizontal strips", () => {
  const styles = readFileSync("components/notes/SecurityNotes.module.css", "utf8");
  const plate = readFileSync("components/notes/DiagramPlate.tsx", "utf8");
  assert.match(styles, /\.docBody\s*\{[^}]*max-width:\s*none;[^}]*margin-inline:\s*0;/s);
  assert.doesNotMatch(plate, /styles\.panoramicCanvas/);
  assert.doesNotMatch(plate, /Scroll horizontally to see all stages/);
});

test("Arabic and English taxonomy visuals share the same canvas", async () => {
  const [arabic, english] = await Promise.all([
    sharp("public/media/notes/security/vulnerability-management/understanding-cve/cve-memory-ar.webp").metadata(),
    sharp("public/media/notes/security/vulnerability-management/understanding-cve/cve-memory-en.webp").metadata()
  ]);
  assert.deepEqual([english.width, english.height], [arabic.width, arabic.height]);
});

test("Bind and reverse shell diagram keeps roles and colors fixed", () => {
  const diagram = metasploitNote.diagrams.find((item) => item.id === "bind-vs-reverse-shell");
  assert.match(diagram.alt, /attacker fixed on the left/i);
  assert.match(diagram.alt, /target fixed on the right/i);
  assert.match(diagram.alt, /blue attacker/i);
  assert.match(diagram.alt, /gold target/i);
  assert.match(diagram.summary, /only the listener and connection direction change/i);
});
