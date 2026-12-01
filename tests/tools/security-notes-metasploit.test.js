import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { metasploitNote } from "../../data/notes/security/metasploit/framework.ts";
import { publicImageManifest } from "../../data/public-image-manifest.generated.ts";

const read = (filePath) => readFileSync(filePath, "utf8");

test("Metasploit is an independent Security note with the complete quick-reference inventory", () => {
  const index = read("data/notes/security/index.ts");
  const note = read("data/notes/security/metasploit/framework.ts");
  assert.match(index, /slug: "metasploit"/);
  assert.match(note, /slug: "framework"/);
  for (const id of [
    "fundamentals", "database", "workspaces", "nmap-integration",
    "console-commands", "module-options", "payload-types", "directories",
    "port-scanning", "service-enumeration", "quick-recall"
  ]) assert.match(note, new RegExp(`id: "${id}"`));
  for (const modulePath of [
    "auxiliary/scanner/smb/smb_version", "auxiliary/scanner/ssh/ssh_version",
    "auxiliary/scanner/ftp/ftp_version", "auxiliary/scanner/smtp/smtp_version",
    "auxiliary/scanner/imap/imap_version", "auxiliary/scanner/pop3/pop3_version",
    "auxiliary/scanner/http/http_version"
  ]) assert.ok(note.includes(modulePath));
});

test("Metasploit Fundamentals embeds its accessible workflow diagram with zoom enabled", () => {
  const diagramId = "metasploit-workflow";
  const imageSrc = "/media/notes/security/metasploit/framework/metasploit-workflow.webp";
  const fundamentals = metasploitNote.parts.find((part) => part.id === "fundamentals");
  const diagram = metasploitNote.diagrams.find((item) => item.id === diagramId);

  assert.ok(diagram, "The workflow must resolve by its diagram ID");
  assert.equal(diagram.partId, fundamentals.id);
  assert.equal(diagram.imageSrc, imageSrc);
  assert.equal(diagram.swapPath, `public${imageSrc}`);
  assert.equal(
    diagram.alt,
    "Metasploit workflow from database and workspace setup through discovery, module selection, configuration, checking, execution, and documentation."
  );
  assert.ok(fundamentals.diagramIds.includes(diagramId));

  const embed = fundamentals.blocks.find(
    (block) => block.type === "diagram-embed" && block.diagramIds.includes(diagramId)
  );
  assert.ok(embed, "Fundamentals must render the workflow inline");
  assert.equal(embed.layout, "single");
  assert.ok(!embed.disableZoom);

  const image = readFileSync(diagram.swapPath);
  assert.equal(image.toString("ascii", 0, 4), "RIFF");
  assert.equal(image.toString("ascii", 8, 12), "WEBP");
  assert.ok(publicImageManifest[imageSrc]?.webp.length, "The workflow must have responsive variants");
});
