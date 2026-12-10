import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { register } from "node:module";
import { ftpNote } from "../../data/notes/security/footprinting/ftp.ts";
import { imapPop3Note } from "../../data/notes/security/footprinting/imap-pop3.ts";
import { smtpNote } from "../../data/notes/security/footprinting/smtp.ts";
import { publicImageManifest } from "../../data/public-image-manifest.generated.ts";

const read = (filePath) => readFileSync(filePath, "utf8");
register("../../scripts/ts-loader.mjs", import.meta.url);
const { metasploitNote } = await import("../../data/notes/security/metasploit/framework.ts");
const { getAllSecurityFolders, getSecurityNote } = await import("../../data/notes/security/index.ts");

const contentParts = metasploitNote.parts.flatMap((part) => part.blocks[0].sections.map((sub) => ({ ...sub, id: sub.id.replace(/^part-/, "") })));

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
  assert.equal(metasploitNote.title, "Metasploit Framework");
  assert.deepEqual(metasploitNote.parts.map(({ id }) => id), [
    "fundamentals", "database-management", "working-with-metasploit", "reconnaissance",
    "exploit-selection", "payloads", "communication", "exploitation", "meterpreter",
    "post-exploitation", "related-articles"
  ]);
  const servicePart = contentParts.find((part) => part.id === "service-enumeration");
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
    "windows/meterpreter/reverse_tcp", "windows/exec", "windows/x64/exec"
  ]) assert.ok(content.includes(value), `Missing ${value}`);
  const link = contentParts.find((part) => part.id === "post-exploitation-extensions").blocks[0].links[0];
  assert.equal(link.href, "/notes/security/post-exploitation/metasploit/");
  assert.ok(getSecurityNote("post-exploitation", "metasploit"));
  assert.match(content, /does not grant administrative privileges/i);
  assert.match(content, /does not prove that payload execution or session creation succeeded/i);
  assert.match(content, /Job IDs and session IDs are independent/);
});

for (const [id, partId, src] of [
  ["bind-vs-reverse-shell", "communication", "/media/notes/security/metasploit/framework/bind-vs-reverse-shell.webp"]
]) {
  test(`${id} is a project-owned accessible diagram`, () => {
    const diagram = metasploitNote.diagrams.find((item) => item.id === id);
    const part = contentParts.find((item) => item.id === "handler");
    assert.ok(diagram);
    assert.equal(diagram.partId, partId);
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

test("payload figures have accessible descriptions and precede the connection diagram", () => {
  const part = contentParts.find(({ id }) => id === "payload-types");
  const figures = part.blocks.filter(({ type }) => type === "payload-figure");
  assert.deepEqual(figures.map(({ variant }) => variant), ["staged"]);
  assert.ok(contentParts.find(({ id }) => id === "stageless-payloads").blocks.some(({ variant }) => variant === "stageless"));
  assert.ok(contentParts.find(({ id }) => id === "payload-names").blocks.some(({ variant }) => variant === "names"));
  assert.ok(figures.every(({ description }) => description.length > 30));
  const handler = contentParts.find(({ id }) => id === "handler");
  assert.ok(handler.blocks.some((block) => block.type === "diagram-embed" && block.diagramIds.includes("bind-vs-reverse-shell")));
  const embeds = contentParts.flatMap(({ blocks }) => blocks.filter(({ type }) => type === "diagram-embed"));
  assert.equal(embeds.length, 2);
  assert.ok(embeds.every((block) => !("disableZoom" in block)));
});

test("the module-type inspector explains both limits of encoding", () => {
  const details = metasploitNote.inspectors["module-types"].details.join(" ");
  assert.match(details, /encoding is not encryption/i);
  assert.match(details, /does not guarantee (a )?detection bypass/i);
});

test("the show missing reference distinguishes option presence from target and port correctness", () => {
  const commands = contentParts.find((part) => part.id === "console-commands");
  const table = commands.blocks.find((block) => block.id === "msf-console-commands");
  const row = table.rows.find((item) => item.cells[0] === "show missing");
  assert.match(row.cells[1], /required options.*unset/i);
  assert.match(row.cells[1], /empty (result|list).*does not (confirm|verify).*target or port.*correct/i);
});

test("the Metasploit exports omit the retired lab attribution", () => {
  const article = read("public/notes/security/metasploit/framework.md");
  const full = read("public/llms-full.txt");
  assert.doesNotMatch(article, /The examples use host 192\.168\.56\.101/);
  assert.doesNotMatch(article, /Hack The Box|HTB Academy|10\.129\.14\.136/);
  assert.ok(full.includes(article.trim()));
});

test("the overview introduces the seven module families in study order", () => {
  const overview = contentParts.find(({id}) => id === "module-types");
  assert.deepEqual(overview.blocks.map(({ type }) => type), ["comparison-table"]);
  assert.deepEqual(overview.blocks[0].rows.map(({ cells }) => cells[0]), [
    "Auxiliary", "Exploit", "Payload", "Post", "Encoder", "NOP", "Evasion"
  ]);
});

test("the file map keeps handlers in Basics and callback execution in the Malware Lab sequence", () => {
  const folders = getAllSecurityFolders();
  const framework = folders.find(({ slug }) => slug === "metasploit");
  const payloads = folders.find(({ slug }) => slug === "malware-lab");
  assert.deepEqual(framework.notes.map(({ slug }) => slug), ["framework"]);
  assert.ok(contentParts.some(({ id }) => id === "handler"));
  assert.deepEqual(payloads.notes.map(({ slug }) => slug), ["introduction-to-malware-analysis", "callback-execution", "msfvenom"]);
});
