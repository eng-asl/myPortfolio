import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { register } from "node:module";
import { ftpNote } from "../../data/notes/security/footprinting/ftp.ts";
import { imapPop3Note } from "../../data/notes/security/footprinting/imap-pop3.ts";
import { smtpNote } from "../../data/notes/security/footprinting/smtp.ts";
import { metasploitNote } from "../../data/notes/security/metasploit/framework.ts";
import { publicImageManifest } from "../../data/public-image-manifest.generated.ts";

const read = (filePath) => readFileSync(filePath, "utf8");
register("../../scripts/ts-loader.mjs", import.meta.url);
const { getAllSecurityFolders, getSecurityNote } = await import("../../data/notes/security/index.ts");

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

test("Metasploit owns the Framework note as a top-level Security folder", () => {
  const folders = getAllSecurityFolders();
  assert.ok(folders.some((folder) => folder.slug === "footprinting"));
  const owners = folders.filter((folder) => folder.notes.includes(metasploitNote));
  assert.deepEqual(owners.map((folder) => [folder.slug, folder.title]), [["metasploit", "Metasploit"]]);
  assert.equal(getSecurityNote("metasploit", "framework"), metasploitNote);
  assert.equal(getSecurityNote("footprinting", "framework"), null);
});

test("Metasploit has the complete quick-reference inventory", () => {
  assert.equal(metasploitNote.title, "Metasploit Framework Quick Reference");
  assert.deepEqual(metasploitNote.parts.map((part) => part.id), [
    "fundamentals", "study-navigation", "private-modules", "database", "workspaces", "nmap-integration",
    "console-commands", "module-options", "payload-types", "directories",
    "port-scanning", "service-enumeration", "quick-recall",
    "exploitation-jobs-sessions", "bind-reverse-shells", "meterpreter-payloads",
    "post-exploitation-extensions", "exploit-no-session", "exploit-selection-checklist"
  ]);
  const servicePart = metasploitNote.parts.find((part) => part.id === "service-enumeration");
  const scannerTable = servicePart.blocks.find((block) => block.id === "msf-service-scanners");
  const paths = scannerTable.rows.map((row) => row.cells[1].replaceAll("`", ""));
  for (const modulePath of [
    "auxiliary/scanner/smb/smb_version", "auxiliary/scanner/ssh/ssh_version",
    "auxiliary/scanner/ftp/ftp_version", "auxiliary/scanner/smtp/smtp_version",
    "auxiliary/scanner/imap/imap_version", "auxiliary/scanner/pop3/pop3_version",
    "auxiliary/scanner/http/http_version"
  ]) assert.ok(paths.includes(modulePath));
});

test("Metasploit expansion distinguishes jobs, sessions, payload context, and failed outcomes", () => {
  const content = JSON.stringify(metasploitNote);
  for (const value of [
    "exploit -j", "sessions -i 1", "sysinfo", "shell",
    "windows/meterpreter/reverse_tcp", "windows/exec", "windows/x64/exec",
    "load kiwi", "creds_all", "lsa_dump_sam", "screenshot", "NTDS.dit"
  ]) assert.ok(content.includes(value), `Missing ${value}`);
  assert.ok(content.includes("C:\\\\Windows\\\\System32\\\\config\\\\SAM"));
  assert.match(content, /does not create higher privileges by itself/i);
  assert.match(content, /does not prove that payload execution or session creation succeeded/i);
  assert.match(content, /routing, filtering, listener settings, and payload compatibility/i);
});

for (const [id, partId, src] of [
  ["bind-vs-reverse-shell", "bind-reverse-shells", "/media/notes/security/metasploit/framework/bind-vs-reverse-shell.webp"],
  ["exploit-session-outcome", "exploit-no-session", "/media/notes/security/metasploit/framework/exploit-session-outcome.webp"],
  ["exploit-selection-checklist", "exploit-selection-checklist", "/media/notes/security/metasploit/framework/exploit-selection-checklist.webp"]
]) {
  test(`${id} is a project-owned accessible diagram`, () => {
    const diagram = metasploitNote.diagrams.find((item) => item.id === id);
    const part = metasploitNote.parts.find((item) => item.id === partId);
    assert.ok(diagram);
    assert.equal(diagram.partId, part.id);
    assert.equal(diagram.imageSrc, src);
    assert.equal(diagram.swapPath, `public${src}`);
    assert.ok(diagram.alt.length > 40);
    assert.ok(part.blocks.some((block) => block.type === "diagram-embed" && block.diagramIds.includes(id)));
    const image = readFileSync(diagram.swapPath);
    assert.equal(image.toString("ascii", 0, 4), "RIFF");
    assert.equal(image.toString("ascii", 8, 12), "WEBP");
    assert.ok(publicImageManifest[src]?.webp.length);
  });
}

test("the final Metasploit section shows the exploit-selection memory card directly", () => {
  const part = metasploitNote.parts.at(-1);
  assert.equal(part.id, "exploit-selection-checklist");
  assert.equal(part.blocks.at(-1).type, "diagram-embed");
  assert.deepEqual(part.blocks.at(-1).diagramIds, ["exploit-selection-checklist"]);
  const content = JSON.stringify(part);
  for (const phrase of ["platform and architecture", "service and exact version", "required access", "module rank"])
    assert.match(content, new RegExp(phrase, "i"));
  assert.doesNotMatch(content, /every exploit can work only/i);
});

test("the module-type inspector explains both limits of encoding", () => {
  const details = metasploitNote.inspectors["module-types"].details.join(" ");
  assert.match(details, /encoding is not encryption/i);
  assert.match(details, /does not guarantee (a )?detection bypass/i);
});

test("the show missing reference distinguishes option presence from target and port correctness", () => {
  const commands = metasploitNote.parts.find((part) => part.id === "console-commands");
  const table = commands.blocks.find((block) => block.id === "msf-console-commands");
  const row = table.rows.find((item) => item.cells[0] === "show missing");
  assert.match(row.cells[1], /required options.*unset/i);
  assert.match(row.cells[1], /empty (result|list).*does not (confirm|verify).*target or port.*correct/i);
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
