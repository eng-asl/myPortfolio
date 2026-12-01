import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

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
