import test from "node:test";
import assert from "node:assert/strict";
import { register } from "node:module";

register("../../scripts/ts-loader.mjs", import.meta.url);
const { getAllSecurityNotes, getSecurityNote } = await import("../../data/notes/security/index.ts");

test("study articles have resolvable internal article links and section anchors", () => {
  const notes = getAllSecurityNotes();
  for (const note of notes) {
    const ids = note.parts.map(part => part.id);
    assert.equal(new Set(ids).size, ids.length, `Duplicate part in ${note.slug}`);
    const inspect = value => {
      if (!value || typeof value !== "object") return;
      if (typeof value.href === "string") {
        const match = value.href.match(/^\/notes\/security\/([^/]+)\/([^/]+)\/(?:#part-(.+))?$/);
        if (match) {
          const destination = getSecurityNote(match[1], match[2]);
          assert.ok(destination, `Missing article: ${value.href}`);
          if (match[3]) assert.ok(destination.parts.some(part => part.id === match[3]), `Missing section: ${value.href}`);
        }
      }
      if (Array.isArray(value)) value.forEach(inspect);
      else Object.values(value).forEach(inspect);
    };
    inspect(note.parts);
  }
});

test("all study popup triggers resolve to real reference entries", () => {
  for (const note of getAllSecurityNotes()) {
    for (const part of note.parts) {
      for (const block of part.blocks) {
        if (block.type === "term-chips") {
          for (const id of block.chipIds) assert.ok(note.inspectors[id], `${note.slug}: missing popup ${id}`);
        }
      }
    }
  }
});
