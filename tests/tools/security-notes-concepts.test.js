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
  assert.deepEqual(note.parts.map((part) => part.id), [
    "mental-model", "pivot-path", "ssh-socks-lab", "session-routing", "lateral-movement", "field-checklist"
  ]);
  const content = JSON.stringify(note);
  for (const term of [
    "Pivot Host", "Port Forwarding", "Tunneling", "SOCKS", "Proxychains",
    "DMZ", "Privilege Escalation", "Lateral Movement"
  ]) assert.ok(content.includes(term), `Missing ${term}`);
  assert.ok(content.includes("ssh -D 9050 ubuntu@192.168.56.101"));
  assert.ok(content.includes("proxychains nmap -sT -Pn 10.10.10.0/24"));
  assert.match(content, /pivoting.*path|path.*pivoting/i);
  assert.match(content, /lateral movement.*access|access.*lateral movement/i);
  assert.doesNotMatch(content, /proxychains nmap -sS/i);
});

test("CVE note explains the ecosystem without equating identifiers and exploits", () => {
  assert.ok(cveModule);
  const note = cveModule.understandingCveNote;
  assert.equal(note.title, "Understanding CVE: IDs, Severity, Weaknesses, and Exploits");
  assert.deepEqual(note.parts.map((part) => part.id), [
    "cve-basics", "security-taxonomy", "zero-day-lifecycle", "triage-workflow", "research-sources",
    "memory-map"
  ]);
  const content = JSON.stringify(note);
  for (const term of [
    "Common Vulnerabilities and Exposures", "Common Vulnerability Scoring System",
    "Common Weakness Enumeration", "Common Platform Enumeration",
    "Common Attack Pattern Enumeration and Classification", "CVE-YEAR-SEQUENCE",
    "Zero-day", "N-day"
  ]) assert.ok(content.includes(term), `Missing ${term}`);
  assert.match(content, /CVE.*identifier.*not.*exploit|identifier.*not.*exploit/i);
  assert.match(content, /vulnerability.*without.*public exploit|not every vulnerability.*exploit/i);
  assert.ok(note.references.some((reference) => reference.href === "https://lnkd.in/p/eFyErKJx"));
  const memoryPart = note.parts.at(-1);
  const switcher = memoryPart.blocks.at(-1);
  assert.equal(switcher.type, "diagram-language-switcher");
  assert.equal(switcher.defaultLanguage, "ar");
  assert.equal(switcher.arabicDiagramId, "cve-memory-ar");
  assert.equal(switcher.englishDiagramId, "cve-memory-en");
});

for (const [noteGetter, id, src] of [
  [() => pivotModule?.pivotingLateralMovementNote, "pivoting-path", "/media/notes/security/post-exploitation/pivoting-lateral-movement/pivoting-path.webp"],
  [() => cveModule?.understandingCveNote, "cve-concepts", "/media/notes/security/vulnerability-management/understanding-cve/cve-concepts.webp"]
]) {
  test(`${id} is a project-owned accessible WebP diagram`, () => {
    const note = noteGetter();
    assert.ok(note);
    const diagram = note.diagrams.find((item) => item.id === id);
    assert.ok(diagram);
    assert.equal(diagram.imageSrc, src);
    assert.equal(diagram.swapPath, `public${src}`);
    assert.ok(diagram.alt.length > 60);
    const image = readFileSync(diagram.swapPath);
    assert.equal(image.toString("ascii", 0, 4), "RIFF");
    assert.equal(image.toString("ascii", 8, 12), "WEBP");
    assert.ok(publicImageManifest[src]?.webp.length);
  });
}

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
