# Metasploit and VirtualBox Notes Expansion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Extend the existing Metasploit reference with five lab-scoped study sections and publish VirtualBox Guest Tools as a separate top-level Virtualization note, supported by three original diagrams.

**Architecture:** Keep Metasploit in its existing Security registry and add a dedicated Virtualization registry with its own index and article route. Reuse the current note data contract and workspace renderer, adding a small navigation configuration so the renderer can emit correct breadcrumbs and Markdown links outside `/notes/security/`. Register both collections with Notes discovery, Markdown generation, search, topics, and sitemap code.

**Tech Stack:** Next.js 16.3 App Router static export, React 19, TypeScript 6, Node test runner, Playwright, Sharp, existing `SecurityNoteEntry` renderer and image pipeline.

## Global Constraints

- Scope Metasploit material to owned systems, authorized labs, and CTFs.
- Use only isolated documentation addresses already present in the article.
- Do not add a working exploit chain, production target, credential list, persistence procedure, or evasion guidance.
- Do not present open ports, fingerprints, banners, module completion, or payload selection as proof of compromise.
- Treat credential-related extensions as sensitive post-exploitation study material.
- Keep the VirtualBox article outside Security at `/notes/virtualization/virtualbox-guest-tools/`.
- Add no assistant, authoring-tool, or cloud-service names to authored note content.
- Preserve unrelated dirty files in the current checkout. Execute from a clean isolated worktree rooted at design commit `dd5ceb5de`.
- Publish only Notes source and the static artifacts required by the affected routes.

---

### Task 1: Define the expansion contracts

**Files:**
- Create: `tests/tools/notes-virtualization.test.js`
- Modify: `tests/tools/security-notes-metasploit.test.js`
- Test: `tests/tools/notes-virtualization.test.js`
- Test: `tests/tools/security-notes-metasploit.test.js`

**Interfaces:**
- Consumes: existing TypeScript loader conventions from `tests/tools/security-notes-metasploit.test.js`.
- Produces: failing behavioral contracts for the Virtualization registry, new routes, discovery surfaces, five Metasploit sections, inspectors, and three diagrams.

- [ ] **Step 1: Write the failing Virtualization registry and content test**

Create a test that imports `@/data/notes/virtualization` and asserts these literal values from the exported objects:

```js
assert.equal(virtualizationFolder.slug, "virtualization");
assert.equal(virtualizationFolder.title, "Virtualization");
assert.deepEqual(virtualizationFolder.notes.map((note) => note.slug), ["virtualbox-guest-tools"]);

const note = getVirtualizationNote("virtualbox-guest-tools");
assert.equal(note?.title, "VirtualBox Guest Tools on Linux");
assert.deepEqual(note?.parts.map((part) => part.id), [
  "guest-tools",
  "reinstall",
  "verify",
  "troubleshooting"
]);
```

Also assert the ordered command sequence appears in one `LINUX` terminal block:

```text
sudo apt update
sudo apt install --reinstall virtualbox-guest-x11 -y
sudo reboot
```

- [ ] **Step 2: Write the failing route and discovery test**

Assert that the route files exist and expose static generation, the main Notes page imports `getVirtualizationNotesAsPostSummaries`, the search API imports `getAllVirtualizationNotes`, the topic route merges Virtualization summaries, the sitemap imports the Virtualization registry, and the AI generator writes `public/notes/virtualization/<slug>.md`.

- [ ] **Step 3: Extend the Metasploit test with the five new section IDs**

Import the actual note and assert the final five IDs appear once and in this order after `quick-recall`:

```js
[
  "exploitation-jobs-sessions",
  "bind-reverse-shells",
  "meterpreter-payloads",
  "post-exploitation-extensions",
  "exploit-no-session"
]
```

Assert the note data contains `exploit -j`, `sessions -i 1`, `sysinfo`, `shell`, `windows/meterpreter/reverse_tcp`, `windows/exec`, `windows/x64/exec`, `load kiwi`, `creds_all`, `lsa_dump_sam`, `screenshot`, the SAM path, and `NTDS.dit`.

- [ ] **Step 4: Add accuracy assertions**

Require note prose to state that an add-user payload is not automatic privilege escalation, a completed exploit attempt does not prove compromise, and reverse connectivity still depends on routing, filtering, listener settings, and payload compatibility.

- [ ] **Step 5: Add the diagram contract assertions**

Assert these IDs and paths:

```text
bind-vs-reverse-shell
/media/notes/security/metasploit/framework/bind-vs-reverse-shell.webp

exploit-session-outcome
/media/notes/security/metasploit/framework/exploit-session-outcome.webp

virtualbox-guest-integration
/media/notes/virtualization/virtualbox-guest-tools/guest-tools-integration.webp
```

Require non-empty alt text, the correct owning section, project files with a WebP signature, responsive manifest entries, and zoom enabled.

- [ ] **Step 6: Run the tests and record RED evidence**

Run:

```bash
node --test tests/tools/notes-virtualization.test.js tests/tools/security-notes-metasploit.test.js
```

Expected: FAIL because the Virtualization registry/routes and new Metasploit sections do not exist.

- [ ] **Step 7: Commit the test contract**

```bash
git add tests/tools/notes-virtualization.test.js tests/tools/security-notes-metasploit.test.js
git commit -m "test: define Metasploit and VirtualBox note expansion"
```

---

### Task 2: Build the VirtualBox note and registry

**Files:**
- Create: `data/notes/virtualization/virtualbox-guest-tools.ts`
- Create: `data/notes/virtualization/index.ts`
- Test: `tests/tools/notes-virtualization.test.js`

**Interfaces:**
- Consumes: `SecurityNoteEntry` and `SecurityFolderEntry` from `types/security-notes.ts`.
- Produces: `virtualboxGuestToolsNote`, `virtualizationFolder`, `getAllVirtualizationNotes()`, `getVirtualizationNote(slug)`, and `getVirtualizationNotesAsPostSummaries()`.

- [ ] **Step 1: Implement the registry interface**

Export this public shape from `data/notes/virtualization/index.ts`:

```ts
export const virtualizationFolder: SecurityFolderEntry;
export function getAllVirtualizationNotes(): SecurityNoteEntry[];
export function getVirtualizationNote(noteSlug: string): SecurityNoteEntry | null;
export function getVirtualizationNotesAsPostSummaries(): Post[];
```

The summary function returns this route and taxonomy:

```ts
{
  slug: `virtualization-${note.slug}`,
  href: `/notes/virtualization/${note.slug}/`,
  title: `Virtualization / ${note.title}`,
  category: "Virtualization",
  series: "Virtualization Field Notes"
}
```

- [ ] **Step 2: Implement the article metadata**

Use these exact identity fields:

```ts
slug: "virtualbox-guest-tools",
folderSlug: "virtualization",
folderTitle: "Virtualization",
title: "VirtualBox Guest Tools on Linux",
protocolBadge: "LAB SETUP",
ports: "N/A",
daemon: "VirtualBox guest services"
```

Use tags `virtualbox`, `virtualization`, `linux`, `guest-additions`, and `lab-setup`.

- [ ] **Step 3: Implement the four visible sections**

Create `guest-tools`, `reinstall`, `verify`, and `troubleshooting`. Keep each takeaway to one sentence. Explain display resize, pointer integration, shared clipboard behavior when enabled, guest-context execution, repository/package checks, reboot, and verification.

- [ ] **Step 4: Add the copyable reinstall terminal**

Use environment `LINUX` and preserve this command order:

```text
sudo apt update
sudo apt install --reinstall virtualbox-guest-x11 -y
sudo reboot
```

Do not claim that package installation overrides disabled VirtualBox clipboard settings.

- [ ] **Step 5: Add compact inspectors**

Create inspectors for Guest Additions, guest/host context, automatic resize, shared clipboard, package availability, and reboot verification. Each inspector has a definition and at least one concrete check.

- [ ] **Step 6: Run the focused data test**

```bash
node --test tests/tools/notes-virtualization.test.js
```

Expected: registry/content assertions pass; route/discovery and diagram assertions remain red.

- [ ] **Step 7: Commit the VirtualBox data**

```bash
git add data/notes/virtualization tests/tools/notes-virtualization.test.js
git commit -m "feat(notes): add VirtualBox Guest Tools reference"
```

---

### Task 3: Add Virtualization routes and discovery integration

**Files:**
- Create: `app/notes/virtualization/page.tsx`
- Create: `app/notes/virtualization/[slug]/page.tsx`
- Modify: `components/notes/SecurityNoteWorkspace.tsx`
- Modify: `lib/seo.ts`
- Modify: `app/notes/page.tsx`
- Modify: `app/writing/page.tsx`
- Modify: `app/notes/topics/[topic]/page.tsx`
- Modify: `app/api/search/route.ts`
- Modify: `app/sitemap.js`
- Modify: `scripts/generate-ai-artifacts.mjs`
- Modify: `lib/ai-markdown.ts`
- Test: `tests/tools/notes-virtualization.test.js`
- Test: `tests/tools/ai-accessibility.test.js`

**Interfaces:**
- Consumes: Task 2 registry exports.
- Produces: `/notes/virtualization/`, `/notes/virtualization/virtualbox-guest-tools/`, Markdown at `/notes/virtualization/virtualbox-guest-tools.md`, and complete discovery registration.

- [ ] **Step 1: Generalize workspace navigation without changing Security defaults**

Add this optional prop:

```ts
export interface NoteWorkspaceNavigation {
  root: { label: string; href: string };
  folder?: { label: string; href: string };
  articleHref: string;
  markdownHref: string;
}
```

`SecurityNoteWorkspace` accepts `navigation?: NoteWorkspaceNavigation`. When absent, compute the current Security links exactly. When present, use it for the breadcrumb and both Markdown links. VirtualBox passes:

```ts
{
  root: { label: "Virtualization", href: "/notes/virtualization/" },
  articleHref: "/notes/virtualization/virtualbox-guest-tools/",
  markdownHref: "/notes/virtualization/virtualbox-guest-tools.md"
}
```

- [ ] **Step 2: Make TechArticle JSON-LD path-aware**

Extend `createTechArticleJsonLd` with optional values while preserving its Security defaults:

```ts
options?: {
  pathname?: string;
  markdownPathname?: string;
  articleSection?: string;
}
```

VirtualBox passes `/notes/virtualization/virtualbox-guest-tools/`, `/notes/virtualization/virtualbox-guest-tools.md`, and `Virtualization`.

- [ ] **Step 3: Create the Virtualization index page**

Use the existing Notes index styles, breadcrumb `Notes / Virtualization`, one article card, summary, reading time, and route `/notes/virtualization/virtualbox-guest-tools/`.

- [ ] **Step 4: Create the static article page**

`generateStaticParams()` returns every Virtualization note slug. Set `dynamicParams = false`, generate metadata with the Markdown alternate, add breadcrumb JSON-LD, add the path-aware TechArticle JSON-LD, and render the shared workspace with Virtualization navigation.

- [ ] **Step 5: Register main listing, writing listing, topics, and search**

Merge `getVirtualizationNotesAsPostSummaries()` beside Security summaries in both listing pages and the topic route. Merge `getAllVirtualizationNotes()` into the search API with URLs `/notes/virtualization/${note.slug}`.

- [ ] **Step 6: Register sitemap entries**

Add the Virtualization index and every Virtualization article. Include Virtualization notes when computing the latest Notes date. Preserve all existing sitemap entries.

- [ ] **Step 7: Register Markdown and AI-readable output**

Import the Virtualization registry in `scripts/generate-ai-artifacts.mjs`, render each note through `renderSecurityNoteMarkdown`, write to `public/notes/virtualization/<slug>.md`, append its Markdown to the full corpus, and extend `renderLlmsTxt` with a dedicated Virtualization section and correct HTML/Markdown URLs.

- [ ] **Step 8: Run focused tests and TypeScript**

```bash
node --test tests/tools/notes-virtualization.test.js tests/tools/ai-accessibility.test.js
node node_modules/typescript/bin/tsc --noEmit --incremental false
```

Expected: route/discovery assertions pass; diagram assertions remain red.

- [ ] **Step 9: Commit route and discovery integration**

```bash
git add app/notes app/writing/page.tsx app/api/search/route.ts app/sitemap.js components/notes/SecurityNoteWorkspace.tsx data/notes/virtualization lib/seo.ts lib/ai-markdown.ts scripts/generate-ai-artifacts.mjs tests/tools/notes-virtualization.test.js tests/tools/ai-accessibility.test.js
git commit -m "feat(notes): publish Virtualization collection routes"
```

---

### Task 4: Expand the Metasploit article

**Files:**
- Modify: `data/notes/security/metasploit/framework.ts`
- Modify: `tests/tools/security-notes-metasploit.test.js`
- Test: `tests/tools/security-notes-metasploit.test.js`

**Interfaces:**
- Consumes: the current `metasploitNote` and its existing 11 sections.
- Produces: five additional sections and inspector entries without creating another Metasploit article.

- [ ] **Step 1: Add Exploitation Jobs and Sessions**

Add `exploitation-jobs-sessions` with a comparison table for `exploit` and `exploit -j`, an SMB 445/139 checkpoint, and terminal examples for `sessions`, `sessions -i 1`, `sysinfo`, `shell`, and `?`. State that a job is not a session.

- [ ] **Step 2: Add Bind and Reverse Shells**

Add `bind-reverse-shells` with a two-row comparison table covering connection direction, listener, firewall/NAT effect, and failure points. Explain that reverse connections are common in authorized tests but not guaranteed.

- [ ] **Step 3: Add Meterpreter and Payload Notes**

Add `meterpreter-payloads` with compact rows for `windows/meterpreter/reverse_tcp`, `windows/exec`, and `windows/x64/exec`. Explain x86/x64 matching and state that `payload/windows/adduser` uses current privileges and is not automatic privilege escalation. Do not include a command sequence that deploys these payloads.

- [ ] **Step 4: Add Post-Exploitation Extensions**

Add `post-exploitation-extensions`. Describe `load kiwi`, `creds_all`, and `lsa_dump_sam` as sensitive lab references. Explain local SAM hashes, the `C:\Windows\System32\config\SAM` path, and the `NTDS.dit` domain distinction. Describe Espia as legacy and `screenshot` through `stdapi` as the modern default.

- [ ] **Step 5: Add Exploit Completed but No Session**

Add `exploit-no-session` with a stage table:

```text
Handler started: Successful
SMB connection on TCP 445: Successful
Windows XP SP3 fingerprint: Successful
Trigger: Unconfirmed
Payload: Unconfirmed
Reverse callback: Unconfirmed
Meterpreter session: Failed
```

List only high-level failure categories and state that module completion ends the attempt without proving compromise.

- [ ] **Step 6: Add inspectors and safety notes**

Create inspectors for jobs, sessions, bind shell, reverse shell, architecture, add-user privilege context, Kiwi, SAM, `NTDS.dit`, Espia, Stdapi, and no-session diagnosis. Credential-related inspectors contain an explicit authorization and sensitive-data warning.

- [ ] **Step 7: Run the Metasploit test**

```bash
node --test tests/tools/security-notes-metasploit.test.js
```

Expected: all content and safety assertions pass; two new diagram assertions remain red.

- [ ] **Step 8: Commit the article expansion**

```bash
git add data/notes/security/metasploit/framework.ts tests/tools/security-notes-metasploit.test.js
git commit -m "feat(notes): expand Metasploit session study reference"
```

---

### Task 5: Generate and wire the three diagrams

**Files:**
- Create: `public/media/notes/security/metasploit/framework/bind-vs-reverse-shell.webp`
- Create: `public/media/notes/security/metasploit/framework/exploit-session-outcome.webp`
- Create: `public/media/notes/virtualization/virtualbox-guest-tools/guest-tools-integration.webp`
- Modify: `data/notes/security/metasploit/framework.ts`
- Modify: `data/notes/virtualization/virtualbox-guest-tools.ts`
- Generated: `data/public-image-manifest.generated.ts`
- Generated: responsive variants under `public/media/generated/responsive/media/notes/`
- Test: both focused note suites

**Interfaces:**
- Consumes: the existing `DiagramSlot`, inline diagram renderer, zoom window, and image pipeline.
- Produces: three accessible project-owned WebP figures with responsive variants.

- [ ] **Step 1: Read and apply the image-generation skill**

Use built-in image generation. Each asset uses a white landscape canvas, rounded cards, gold/blue/green/charcoal palette, short exact English labels, no branding, no logos, and no watermark.

- [ ] **Step 2: Generate Bind Shell vs Reverse Shell**

Require these exact labels:

```text
Bind Shell
Target Listens
Tester Connects
Reverse Shell
Tester Listens
Target Connects Back
Firewall / NAT
```

Save the selected result to the exact project WebP path after visual inspection.

- [ ] **Step 3: Generate Exploit Attempt and Session Result**

Require these exact ordered labels:

```text
Handler
SMB Connection
Fingerprint
Trigger
Payload
Callback
Session
No Session Created
```

Use green for observed successes, gold for unconfirmed stages, and red only for the failed session outcome.

- [ ] **Step 4: Generate VirtualBox Guest Integration**

Require these exact ordered labels:

```text
Host OS
VirtualBox
Linux Guest
Guest Tools
Display Resize
Pointer
Clipboard
```

- [ ] **Step 5: Run the image pipeline**

```bash
npm run prepare:images
```

Retain only the three source images, their manifest entries, and their responsive variants. Restore incidental unrelated generator output before staging.

- [ ] **Step 6: Register the diagrams**

Use IDs `bind-vs-reverse-shell`, `exploit-session-outcome`, and `virtualbox-guest-integration`. Set each owning section, precise alt text, correct `swapPath`, and `panoramic: true` where the 320px inline version cannot keep the first and last labels readable.

- [ ] **Step 7: Run focused image and note tests**

```bash
node --test tests/tools/notes-virtualization.test.js tests/tools/security-notes-metasploit.test.js tests/tools/public-image-pipeline.test.js tests/tools/public-image-audit.test.js
```

Expected: all diagram, content, and image checks pass.

- [ ] **Step 8: Commit the diagrams**

```bash
git add data/notes data/public-image-manifest.generated.ts public/media/notes public/media/generated/responsive/media/notes tests/tools/notes-virtualization.test.js tests/tools/security-notes-metasploit.test.js
git commit -m "feat(notes): add Metasploit and VirtualBox diagrams"
```

---

### Task 6: Generate artifacts and verify the source release

**Files:**
- Create: `public/notes/virtualization/virtualbox-guest-tools.md`
- Modify: `public/notes/security/metasploit/framework.md`
- Modify: `public/llms.txt`
- Modify: `public/llms-full.txt`
- Test: focused notes and accessibility suites

**Interfaces:**
- Consumes: both note registries and all three diagram registrations.
- Produces: complete Markdown, search, topic, sitemap, and static route output ready for scoped publication.

- [ ] **Step 1: Generate Markdown and AI-readable artifacts**

```bash
node scripts/generate-ai-artifacts.mjs
```

Confirm the VirtualBox Markdown URL and the expanded Metasploit Markdown contain their full article text and correct canonical routes.

- [ ] **Step 2: Run focused tests**

```bash
node --test tests/tools/security-notes-ftp.test.js tests/tools/security-notes-metasploit.test.js tests/tools/notes-virtualization.test.js tests/tools/ai-accessibility.test.js
```

Expected: all focused tests pass with no warnings.

- [ ] **Step 3: Run TypeScript and the production build**

```bash
node node_modules/typescript/bin/tsc --noEmit --incremental false
node node_modules/next/dist/bin/next build
```

Expected: the existing Security routes, both Virtualization routes, and both Markdown endpoints generate successfully.

- [ ] **Step 4: Run the browser matrix**

At 1920, 960, 375, and 320 pixels verify both articles, all copy controls including inspector terminals, inspector search, Escape/close focus restoration, diagram load/pan/enlarge/close behavior, first and last label readability, and no page-level overflow.

- [ ] **Step 5: Verify discovery surfaces**

Check the main Notes listing, `/notes/virtualization/`, topic routes for `virtualbox` and `metasploit`, `/api/search`, both Markdown URLs, and sitemap entries. Confirm Metasploit remains under Security and VirtualBox never appears as a Security folder.

- [ ] **Step 6: Audit authored text and source scope**

Scan new note data and Markdown for assistant, authoring-tool, and cloud-service names. Require the cumulative diff to stay within the design/plan, note registries/data, Virtualization routes, shared navigation/SEO/discovery integration, tests, generated Notes artifacts, and the three media families.

- [ ] **Step 7: Commit generated source artifacts**

```bash
git add app/notes app/writing/page.tsx app/api/search/route.ts app/sitemap.js components/notes/SecurityNoteWorkspace.tsx data/notes data/public-image-manifest.generated.ts lib/seo.ts lib/ai-markdown.ts scripts/generate-ai-artifacts.mjs public/notes public/llms.txt public/llms-full.txt public/media/notes public/media/generated/responsive/media/notes tests/tools
git commit -m "release(notes): publish Metasploit and VirtualBox expansion"
```

---

### Task 7: Publish Notes-only output and verify live

**Files:**
- Publication worktree: affected files under `notes/`
- Publication worktree: release-specific namespace under `notes-assets/`
- Publication worktree: affected images under `media/notes/`
- Publication worktree: `api/search`
- Publication worktree: affected topic pages
- Publication worktree: `sitemap.xml`

**Interfaces:**
- Consumes: the verified source commit and static `out/` directory from Task 6.
- Produces: one source ref update and one static publication ref update with exact live-byte verification.

- [ ] **Step 1: Prepare a release-specific asset namespace**

Use the exact namespace `/notes-assets/metasploit-virtualization-20261201/`. Do not replace or remove assets used by unrelated routes.

- [ ] **Step 2: Stage only affected static output**

Copy the Metasploit article/folder dependencies, Virtualization index/article dependencies, main Notes listing dependencies, required topic pages, Markdown files, three diagram families, search JSON, sitemap, and the release namespace. Exclude unrelated site routes and root AI indexes from static publication unless the established allowlist explicitly includes them.

- [ ] **Step 3: Audit the publication diff**

Require every changed path to match one of these prefixes:

```text
notes/
notes-assets/metasploit-virtualization-20261201/
media/notes/
api/search
sitemap.xml
```

Allow only the exact topic pages required by the new and updated articles.

- [ ] **Step 4: Commit source and publication**

Use `ahmed-ibrahim-asl <aassal950@gmail.com>`. Create one final source release commit if Task 6 left verified changes, and one static publication commit. Keep both worktrees clean after committing.

- [ ] **Step 5: Push exact commits atomically without force**

Push the verified source HEAD to `refs/heads/source` and publication HEAD to `refs/heads/main`. Confirm both full remote SHAs with `git ls-remote`.

- [ ] **Step 6: Poll live content**

Require HTTP 200 and byte-equivalent committed HTML or Markdown for:

```text
/notes/security/metasploit/framework/
/notes/security/metasploit/framework.md
/notes/virtualization/
/notes/virtualization/virtualbox-guest-tools/
/notes/virtualization/virtualbox-guest-tools.md
```

- [ ] **Step 7: Run live browser verification**

At 1920, 375, and 320 pixels repeat the content, clipboard, inspector, diagram, focus, navigation, discovery, and overflow checks. Record the source/main SHAs, deployment URL, route hashes, viewport matrix, and exact allowed-path inventories.
