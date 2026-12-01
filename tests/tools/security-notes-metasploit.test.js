import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ftpNote } from "../../data/notes/security/footprinting/ftp.ts";
import { imapPop3Note } from "../../data/notes/security/footprinting/imap-pop3.ts";
import { smtpNote } from "../../data/notes/security/footprinting/smtp.ts";
import { metasploitNote } from "../../data/notes/security/metasploit/framework.ts";
import { publicImageManifest } from "../../data/public-image-manifest.generated.ts";

const read = (filePath) => readFileSync(filePath, "utf8");

const protocolSections = [
  [ftpNote, "nmap-footprinting", ["ftp"]],
  [smtpNote, "enumeration", ["smtp"]],
  [imapPop3Note, "enumeration", ["imap", "pop3"]]
];

const referenceLink = {
  label: "Open the Metasploit Framework reference",
  href: "/notes/security/metasploit/framework/"
};

for (const [note, sectionId, protocols] of protocolSections) {
  const { blocks } = note.parts.find((part) => part.id === sectionId);

  for (const protocol of protocols) {
    const moduleCommand = `use auxiliary/scanner/${protocol}/${protocol}_version`;
    const cardIndex = blocks.findIndex(
      (block) => block.type === "terminal" && block.terminal.lines[0]?.text === moduleCommand
    );

    test(`${protocol.toUpperCase()} has a Metasploit version scanner card for the lab host`, () => {
      assert.ok(cardIndex >= 0, `Missing console card for ${moduleCommand}`);
      const card = blocks[cardIndex].terminal;
      assert.equal(card.environment, "MSFCONSOLE");
      assert.deepEqual(card.lines.map((line) => line.text), [
        moduleCommand,
        "set RHOSTS 192.168.56.101",
        "show options",
        "show missing",
        "run"
      ]);
    });

    test(`${protocol.toUpperCase()} card is followed by the Metasploit Framework reference link`, () => {
      assert.ok(cardIndex >= 0, `Missing console card for ${moduleCommand}`);
      const nextBlock = blocks[cardIndex + 1];
      assert.equal(nextBlock?.type, "context-links");
      assert.deepEqual(nextBlock.links, [referenceLink]);
    });
  }
}

test("The FTP Metasploit card fits within the existing 12 sections", () => {
  assert.equal(ftpNote.parts.length, 12);
});

test("Metasploit is an independent Security note with the complete quick-reference inventory", () => {
  assert.equal(metasploitNote.title, "Metasploit Framework Quick Reference");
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

test("the Metasploit article and both Markdown exports attribute its private lab examples", () => {
  const attribution = metasploitNote.authorAttributionNote;
  assert.match(attribution ?? "", /isolated lab/);
  assert.ok(attribution.includes("192.168.56.101"));
  assert.ok(attribution.includes("192.168.56.0/24"));
  const article = read("public/notes/security/metasploit/framework.md");
  const full = read("public/llms-full.txt");
  assert.ok(article.includes(attribution));
  assert.doesNotMatch(article, /Hack The Box|HTB Academy|10\.129\.14\.136/);
  assert.ok(full.includes(article.trim()));
});

test("Metasploit Fundamentals embeds its accessible workflow diagram with zoom enabled", () => {
  const diagramId = "metasploit-workflow";
  const imageSrc = "/media/notes/security/metasploit/framework/metasploit-workflow.webp";
  const fundamentals = metasploitNote.parts.find((part) => part.id === "fundamentals");
  const diagram = metasploitNote.diagrams.find((item) => item.id === diagramId);

  assert.ok(diagram, "The workflow must resolve by its diagram ID");
  assert.equal(diagram.partId, fundamentals.id);
  assert.equal(diagram.panoramic, true);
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
