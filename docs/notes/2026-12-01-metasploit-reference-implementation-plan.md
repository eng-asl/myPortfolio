# Metasploit Framework Notes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish one searchable Metasploit Framework quick-reference note in its own Security section, plus compact enumeration snippets in the existing FTP, SMTP, and IMAP/POP3 notes.

**Architecture:** Reuse the current data-driven `SecurityNoteEntry` renderer and dynamic static-export routes. Register a new `metasploit` folder with one `framework` note, represent supporting explanations as inspector entries, and preserve the existing protocol articles while appending one small module workflow to each. Generate a single project-owned WebP diagram and the normal Markdown/static artifacts.

**Tech Stack:** Next.js 16.3 App Router static export, React 19, TypeScript 6, Node test runner, Playwright, Sharp, existing security-note components.

## Global Constraints

- Metasploit is a top-level Security section and must not be placed under Footprinting.
- Keep all current Metasploit material in one note for now.
- Keep visible sections concise; use existing inspector pop-ups for supporting detail.
- Preserve the current FTP, SMTP, IMAP, and POP3 manual workflows.
- Add no exploit chains, payload-generation walkthroughs, credential lists, production targets, SSH article, SMB article, or standalone Nmap article.
- Use only isolated documentation addresses in lab examples and label the material for authorized labs and CTFs.
- Do not infer vulnerability from a product or version banner.
- Publish only Notes source and required static output.

---

### Task 1: Add the Metasploit content contract

**Files:**
- Create: `tests/tools/security-notes-metasploit.test.js`
- Modify: `types/security-notes.ts`
- Test: `tests/tools/security-notes-metasploit.test.js`

**Interfaces:**
- Consumes: the existing `SecurityNoteEntry`, `TerminalBlockData`, `InspectorEntry`, and static route conventions.
- Produces: a test contract for `folderSlug: "metasploit"`, `slug: "framework"`, eleven section IDs, required module paths, popup inspector IDs, Markdown output, and protocol snippets.

- [ ] **Step 1: Write the failing structural test**

```js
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
```

- [ ] **Step 2: Run the test and confirm it fails because the new note does not exist**

Run: `node --test tests/tools/security-notes-metasploit.test.js`

Expected: FAIL with a missing `data/notes/security/metasploit/framework.ts` file.

- [ ] **Step 3: Extend the terminal environment type**

```ts
environment:
  | "LINUX"
  | "FTP CLIENT"
  | "CONFIG"
  | "BANNER"
  | "SMTP"
  | "IMAP"
  | "POP3"
  | "MSFCONSOLE";
```

- [ ] **Step 4: Run the existing security-note tests**

Run: `node --test tests/tools/security-notes-ftp.test.js tests/tools/security-notes-metasploit.test.js`

Expected: the FTP suite passes and the new suite still fails only on missing Metasploit implementation.

### Task 2: Implement and register the central note

**Files:**
- Create: `data/notes/security/metasploit/framework.ts`
- Modify: `data/notes/security/index.ts`
- Test: `tests/tools/security-notes-metasploit.test.js`

**Interfaces:**
- Consumes: `SecurityNoteEntry` and the renderer's existing block types.
- Produces: `metasploitNote: SecurityNoteEntry` and a registered `SecurityFolderEntry` at `/notes/security/metasploit/framework/`.

- [ ] **Step 1: Implement the eleven visible sections**

Use this exact outline and keep every section's `takeaway` to one sentence:

```ts
const sectionIds = [
  "fundamentals", "database", "workspaces", "nmap-integration",
  "console-commands", "module-options", "payload-types", "directories",
  "port-scanning", "service-enumeration", "quick-recall"
] as const;
```

The visible blocks must include compact tables, terminal examples, the lab-only callout, and the final recall sequence. Use `192.168.56.101` and `192.168.56.0/24` only as isolated documentation examples.

- [ ] **Step 2: Add inspector pop-ups**

Create inspector IDs for module types, database initialization, workspaces, each common option, staged/stageless payloads, SYN scans, and service modules. Each inspector must contain a short definition and one or more concrete details; risky/destructive behavior such as `msfdb reinit` and workspace deletion must include a `securityNote`.

- [ ] **Step 3: Register the folder**

```ts
import { metasploitNote } from "./metasploit/framework";

{
  slug: "metasploit",
  title: "Metasploit",
  phaseCode: "TOOLKIT",
  summary: "Framework setup, database-backed organization, scanning, module selection, options, payload models, and service enumeration.",
  notes: [metasploitNote]
}
```

- [ ] **Step 4: Run the structural test**

Run: `node --test tests/tools/security-notes-metasploit.test.js`

Expected: the central-note assertions pass; protocol snippet assertions remain failing until Task 4.

### Task 3: Add and wire the workflow diagram

**Files:**
- Create: `public/media/notes/security/metasploit/framework/metasploit-workflow.webp`
- Modify: `data/notes/security/metasploit/framework.ts`
- Generated: `data/public-image-manifest.generated.ts`
- Test: `tests/tools/security-notes-metasploit.test.js`

**Interfaces:**
- Consumes: `DiagramSlot` and the existing inline `diagram-embed` renderer.
- Produces: `metasploit-workflow` diagram displayed in the Fundamentals section with optional enlarged view.

- [ ] **Step 1: Generate the educational diagram**

Use a white landscape canvas with the current gold, blue, green, and charcoal palette. Show this sequence with short English labels and no branding or watermark:

`Database -> Workspace -> Discover -> Search Module -> Configure -> Check -> Run -> Document`

- [ ] **Step 2: Convert the selected image to WebP**

Run the existing Sharp pipeline through `npm run prepare:images` after placing the source image at the exact project path.

Expected: the source WebP and its manifest entry exist without modifying unrelated source images.

- [ ] **Step 3: Register the diagram**

```ts
{
  id: "metasploit-workflow",
  figLabel: "Workflow",
  partId: "fundamentals",
  title: "Metasploit study and lab workflow",
  summary: "Organize findings, discover services, select and validate a module, execute it in scope, then document the result.",
  imageSrc: "/media/notes/security/metasploit/framework/metasploit-workflow.webp",
  swapPath: "public/media/notes/security/metasploit/framework/metasploit-workflow.webp",
  alt: "Metasploit workflow from database and workspace setup through discovery, module selection, configuration, checking, execution, and documentation."
}
```

- [ ] **Step 4: Verify the diagram contract**

Run: `node --test tests/tools/security-notes-metasploit.test.js`

Expected: the diagram path, data ID, alt text, and project file assertions pass.

### Task 4: Add compact protocol enumeration snippets

**Files:**
- Modify: `data/notes/security/footprinting/ftp.ts`
- Modify: `data/notes/security/footprinting/smtp.ts`
- Modify: `data/notes/security/footprinting/imap-pop3.ts`
- Test: `tests/tools/security-notes-metasploit.test.js`

**Interfaces:**
- Consumes: the existing `terminal` and `context-links` blocks.
- Produces: small `MSFCONSOLE` terminal cards and links to `/notes/security/metasploit/framework/`.

- [ ] **Step 1: Add the FTP snippet**

```text
use auxiliary/scanner/ftp/ftp_version
set RHOSTS 192.168.56.101
show options
show missing
run
```

- [ ] **Step 2: Add the SMTP snippet**

Use `auxiliary/scanner/smtp/smtp_version` and state that module options determine the supported port/TLS behavior; preserve the existing OpenSSL examples.

- [ ] **Step 3: Add the IMAP and POP3 snippets**

Use separate cards for `auxiliary/scanner/imap/imap_version` and `auxiliary/scanner/pop3/pop3_version`; do not imply implicit-TLS support without checking the selected module's options.

- [ ] **Step 4: Add central-note links**

Every protocol snippet must include a `context-links` block with:

```ts
{ label: "Open the Metasploit Framework reference", href: "/notes/security/metasploit/framework/" }
```

- [ ] **Step 5: Run both security-note suites**

Run: `node --test tests/tools/security-notes-ftp.test.js tests/tools/security-notes-metasploit.test.js`

Expected: all tests pass and the FTP section count remains 12.

### Task 5: Generate artifacts and verify the complete release

**Files:**
- Create: `public/notes/security/metasploit/framework.md`
- Modify: `public/notes/security/footprinting/ftp.md`
- Modify: `public/notes/security/footprinting/smtp.md`
- Modify: `public/notes/security/footprinting/imap-pop3.md`
- Generated: `public/llms.txt`
- Generated: `public/llms-full.txt`
- Test: `tests/tools/security-notes-metasploit.test.js`

**Interfaces:**
- Consumes: all registered `SecurityNoteEntry` values.
- Produces: static HTML/RSC, Markdown, search entries, sitemap entries, topic pages, and a Notes-only publication diff.

- [ ] **Step 1: Generate AI-readable artifacts**

Run: `node scripts/generate-ai-artifacts.mjs`

Expected: the central Markdown export exists and the three protocol Markdown exports contain their compact snippets.

- [ ] **Step 2: Run the focused and accessibility suites**

Run: `node --test tests/tools/security-notes-ftp.test.js tests/tools/security-notes-metasploit.test.js tests/tools/ai-accessibility.test.js`

Expected: all tests pass.

- [ ] **Step 3: Build the static site**

Run: `node node_modules/next/dist/bin/next build`

Expected: `/notes/security/metasploit/` and `/notes/security/metasploit/framework/` are statically generated with no TypeScript errors.

- [ ] **Step 4: Run browser verification**

At widths `1920`, `960`, `375`, and `320`, verify:

```js
await expect(page.getByRole("heading", { name: "Metasploit Framework Quick Reference" })).toBeVisible();
await expect(page.locator('section[id^="part-"]')).toHaveCount(11);
await expect(page.locator('[data-diagram-id="metasploit-workflow"] img')).toBeVisible();
await expect(page.getByTestId("floating-note-window")).toBeVisible();
```

Also verify no horizontal overflow, every terminal copy button, inspector search hits, diagram enlargement and close/focus restoration, folder navigation, main Notes listing, search API, Markdown URL, sitemap, and links from FTP/SMTP/IMAP/POP3.

- [ ] **Step 5: Audit the release scope**

Require source changes to remain under the design/plan documents, security-note data, note types/tests, generated Notes artifacts, and the new media path. Require publication changes to remain under `notes/`, the release-specific asset namespace, `media/notes/`, `api/search`, and `sitemap.xml`.

- [ ] **Step 6: Commit, publish, and verify live output**

Create one source commit and one static publication commit with the user's Git identity. Push the exact source and publication commits without force. Poll the live Metasploit route and the three protocol routes until their HTML matches the published commit, then run the desktop/mobile browser checks against the live site.
