import { register } from "node:module";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

register("./ts-loader.mjs", pathToFileURL(path.join(process.cwd(), "scripts", "ts-loader.mjs")));

const [
  { getAllSecurityFolders, getAllSecurityNotes },
  { getAllVirtualizationNotes },
  { getAllPosts },
  { profile, projects, publications },
  { groupWork },
  { toolCategories },
  { engineeringTools },
  {
    renderLlmsFullTxt,
    renderLlmsTxt,
    renderPostMarkdown,
    renderSecurityNoteMarkdown
  }
] = await Promise.all([
  import("@/data/notes/security"),
  import("@/data/notes/virtualization"),
  import("@/lib/content"),
  import("@/data/portfolio"),
  import("@/data/work-categories.js"),
  import("@/data/tool-categories.js"),
  import("@/data/tools.js"),
  import("@/lib/ai-markdown")
]);

function writeUtf8Lf(filePath, content) {
  mkdirSync(path.dirname(filePath), { recursive: true });
  const normalized = content.replace(/\r\n?/g, "\n");
  writeFileSync(filePath, normalized, "utf8");
}

const publicNotesDir = path.join(process.cwd(), "public", "notes");
rmSync(publicNotesDir, { recursive: true, force: true });

const securityFolders = getAllSecurityFolders();
const securityNotes = getAllSecurityNotes();
const virtualizationNotes = getAllVirtualizationNotes();
const publishedPosts = getAllPosts({ includeDrafts: false });

const securityDocs = [];
for (const note of securityNotes) {
  const md = renderSecurityNoteMarkdown(note);
  securityDocs.push(md);
  const outPath = path.join(publicNotesDir, "security", note.folderSlug, `${note.slug}.md`);
  writeUtf8Lf(outPath, md);
}

// Keep the previous Markdown URL useful for readers who bookmarked the separate note.
writeUtf8Lf(path.join(publicNotesDir, "security", "meterpreter", "callbacks-handlers.md"),
  "# Handlers\n\n[Read the handler section in Meterpreter Basics](https://eng-asl.com/notes/security/metasploit/framework/#part-handler).\n");

writeUtf8Lf(path.join(publicNotesDir, "security", "meterpreter", "basics.md"),
  "# Meterpreter\n\n[Read Meterpreter in the Metasploit Framework reference](https://eng-asl.com/notes/security/metasploit/framework/#part-meterpreter).\n");

// Malware Lab replaced the MSFVenom folder and the separate Meterpreter static studies.
for (const [from, to, title] of [
  ["msfvenom/basics.md", "malware-lab/msfvenom.md", "MSFVenom: Payloads, Formats & Encoding"],
  ["meterpreter/callback-execution.md", "malware-lab/callback-execution.md", "Callback Execution & XOR"]
]) {
  writeUtf8Lf(path.join(publicNotesDir, "security", ...from.split("/")),
    `# ${title}

[This note moved to the Malware Lab folder](https://eng-asl.com/notes/security/${to}).
`);
}

const { getAllElectronicsNotes } = await import("@/data/notes/electronics");
const electronicsNotes = getAllElectronicsNotes();
const electronicsDocs = electronicsNotes.map(note => {
  const md = renderSecurityNoteMarkdown(note, {
    canonicalPathname: `/notes/electronics/${note.slug}/`,
    markdownPathname: `/notes/electronics/${note.slug}.md`
  });
  writeUtf8Lf(path.join(publicNotesDir, "electronics", `${note.slug}.md`), md);
  return md;
});

const virtualizationDocs = [];
for (const note of virtualizationNotes) {
  const md = renderSecurityNoteMarkdown(note, {
    canonicalPathname: `/notes/virtualization/${note.slug}/`,
    markdownPathname: `/notes/virtualization/${note.slug}.md`
  });
  virtualizationDocs.push(md);
  const outPath = path.join(publicNotesDir, "virtualization", `${note.slug}.md`);
  writeUtf8Lf(outPath, md);
}

const postDocs = [];
for (const post of publishedPosts) {
  if (post.draft) continue;
  const md = renderPostMarkdown(post);
  postDocs.push(md);
  const outPath = path.join(publicNotesDir, `${post.slug}.md`);
  writeUtf8Lf(outPath, md);
}

const llmsTxt = renderLlmsTxt({
  profile,
  securityFolders,
  virtualizationNotes,
  electronicsNotes,
  posts: publishedPosts,
  projectGroups: groupWork(projects),
  publications,
  toolCategories,
  engineeringTools
});

const llmsFullTxt = renderLlmsFullTxt({
  summaryTxt: llmsTxt,
  securityNotesMarkdown: [...securityDocs, ...virtualizationDocs, ...electronicsDocs],
  postsMarkdown: postDocs
});

writeUtf8Lf(path.join(process.cwd(), "public", "llms.txt"), llmsTxt);
writeUtf8Lf(path.join(process.cwd(), "public", "llms-full.txt"), llmsFullTxt);

console.log(
  `Generated ${securityDocs.length} security .md file(s), ${virtualizationDocs.length} virtualization .md file(s), ${postDocs.length} note .md file(s), llms.txt, and llms-full.txt.`
);
