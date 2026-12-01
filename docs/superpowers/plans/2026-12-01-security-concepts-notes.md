# Security Concepts Notes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the confusing shell-direction diagram and publish standalone Pivoting and CVE notes.

**Architecture:** Reuse the current `SecurityNoteEntry` schema and dynamic Security routes. Add two focused article data modules, register them in `data/notes/security/index.ts`, and let the existing discovery and export pipelines consume the registry.

**Tech Stack:** Next.js static export, TypeScript note data, Node test runner, Sharp image pipeline, Puppeteer browser verification.

## Global Constraints

- Keep attacker left/blue and target right/gold in both shell diagrams.
- Keep all offensive examples scoped to authorized labs and CTFs.
- Keep the two new articles separate from Metasploit and Footprinting.
- Do not use the user's final meme image as an article asset.
- Publish Notes-only changes.

---

### Task 1: Write failing content contracts

**Files:**
- Create: `tests/tools/security-notes-concepts.test.js`

- [ ] Test the two new folder/article routes, exact section order, concise definitions, safe command examples, references, and diagram contracts.
- [ ] Test that the Metasploit diagram metadata states the fixed left/right roles.
- [ ] Run the focused tests and confirm they fail because the new modules and revised diagram are missing.

### Task 2: Create and inspect the three diagrams

**Files:**
- Replace: `public/media/notes/security/metasploit/framework/bind-vs-reverse-shell.webp`
- Create: `public/media/notes/security/post-exploitation/pivoting-lateral-movement/pivoting-path.webp`
- Create: `public/media/notes/security/vulnerability-management/understanding-cve/cve-concepts.webp`

- [ ] Generate each infographic independently with the approved visual rules.
- [ ] Inspect each output for label accuracy, fixed roles, arrow direction, contrast, and lack of branding.
- [ ] Convert selected outputs to project WebP assets.

### Task 3: Implement the two note modules and registry

**Files:**
- Create: `data/notes/security/post-exploitation/pivoting-lateral-movement.ts`
- Create: `data/notes/security/vulnerability-management/understanding-cve.ts`
- Modify: `data/notes/security/index.ts`
- Modify: `data/notes/security/metasploit/framework.ts`

- [ ] Add the Pivoting article with linear sections, glossary inspectors, lab commands, safety callout, diagram, and references.
- [ ] Add the CVE article with taxonomy, identifier format, zero-day/N-day, vulnerability-versus-exploit guidance, diagram, and references.
- [ ] Update shell-direction diagram metadata and register the two folders.
- [ ] Run focused tests and confirm they pass.

### Task 4: Generate derived artifacts

**Files:**
- Modify generated image manifest/cache/audit files.
- Create generated responsive note images.
- Create Markdown exports for both articles.
- Modify `public/llms.txt` and `public/llms-full.txt`.

- [ ] Run the public image pipeline.
- [ ] Run the AI artifact generator.
- [ ] Confirm generated files contain the two new routes and no unrelated authored changes.

### Task 5: Verify and publish

**Files:**
- Create ignored browser/release scripts under `.ease/` as needed.

- [ ] Run focused tests and the production build.
- [ ] Verify both articles and all three diagrams at 1920, 960, 375, and 320 pixels.
- [ ] Commit source changes.
- [ ] Build a Notes-only publication, verify it locally, and push source and main atomically.
- [ ] Confirm live article, Markdown, and image URLs return HTTP 200.
