import type { NoteContentBlock, NotePart, SecurityNoteEntry, TerminalBlockData } from "@/types/security-notes";
import { attachStudyDiagram } from "../../study-diagrams";

const paragraph = (text: string): NoteContentBlock => ({ type: "paragraph", text });
const bullets = (...items: string[]): NoteContentBlock => ({ type: "bullets", items });
const table = (id: string, columns: string[], rows: string[][]): NoteContentBlock => ({ type: "comparison-table", id, columns, rows: rows.map(cells => ({ cells })) });
const terminal = (id: string, title: string, environment: TerminalBlockData["environment"], commands: string[]): NoteContentBlock => ({
  type: "terminal", terminal: { id, title, environment, lines: commands.map(text => ({ kind: "command", text })) }
});
const part = (id: string, title: string, takeaway: string, blocks: NoteContentBlock[]): NotePart => ({ id, shortTitle: title, title, takeaway, intro: "", diagramIds: [], blocks });
const makeNote = (slug: string, title: string, summary: string, parts: NotePart[]): SecurityNoteEntry => ({
  slug, folderSlug: "meterpreter", folderTitle: "Metasploit & Meterpreter", title, summary,
  publishedAt: "2026-12-02", updatedAt: "2026-12-06", difficulty: "Study Reference", readingTime: 8,
  tags: ["Security", "Meterpreter", "Metasploit", "Study"], protocolBadge: "Study Notes", ports: "Lab-specific", daemon: "Metasploit Framework",
  authorAttributionNote: "Personal study examples use isolated virtual machines. Source-analysis observations are identified separately from runtime evidence.",
  quickFacts: [], diagrams: [], inspectors: {}, parts,
  references: [{ label: "Metasploit documentation", href: "https://docs.metasploit.com/" }]
});

export { msfvenomBasicsNote } from "../msfvenom/basics";

export const callbackExecutionNote = makeNote("callback-execution", "Callback Execution: A Static Study", "Read a Windows function callback in source code and distinguish event-driven execution from claims about antivirus detection.", [
  part("callback-meaning", "Two Meanings of Callback", "A function callback and a reverse network connection are different mechanisms.", [
    table("callback-meanings", ["Term", "Meaning", "Question to ask"], [["Function callback", "A function address supplied to an API for later invocation.", "Which API calls which function, with which signature?"], ["Network callback", "A connection initiated back to a listener.", "Which process connects to which endpoint?"]]),
    paragraph("A program can use a function callback without any network connection. A callback name alone does not identify a reverse shell, Meterpreter, or malicious behavior.")
  ]),
  part("source-observations", "What the Supplied Source Shows", "These are static source observations, not a binary execution report.", [
    paragraph("The supplied Callback.cpp contains payload transformation, memory-permission changes, and multiple callback-oriented execution paths. Enumeration APIs, timer-related behavior, and a verifier-related path appear in the text. Source comments also describe timing checks."),
    paragraph("A comment claims no RWX, yet the decryption routine visibly requests PAGE_EXECUTE_READWRITE through VirtualProtect before restoring protection. This contradicts an absolute no-RWX interpretation of that comment. It does not prove which path a separately built executable actually takes."),
    bullets("Separate declarations, comments, call sites, return values, and verified runtime events.", "A callback signature must match the API contract; a cast alone does not prove compatibility or correctness.", "API success or a printed success message does not establish that the intended payload completed.", "Encoded bytes can become readable in memory after transformation; file-only observations are incomplete.")
  ]),
  part("reading-method", "Read the Control Flow", "Follow data, permissions, and invocation as separate evidence trails.", [
    { type: "steps-grid", cards: [{ code: "01", title: "Identify input", body: "Locate the embedded data and how its size is derived." }, { code: "02", title: "Describe transformation", body: "Explain the transformation conceptually and note when data changes." }, { code: "03", title: "Track permissions", body: "Record the requested memory protections and restoration paths." }, { code: "04", title: "Identify invocation", body: "Distinguish registering a callback from evidence that it ran." }] },
    paragraph("This note records a static reading only. No source was compiled, no embedded bytes were executed, and no detection-bypass claim was tested."),
    { type: "context-links", links: [{ label: "Network handlers in Meterpreter Basics", href: "/notes/security/metasploit/framework/#part-handler" }, { label: "Static versus dynamic analysis", href: "/notes/security/msfvenom/basics/#part-analysis" }] }
  ])
]);

export const loaderAnalysisNote = makeNote("loader-analysis", "Loader Concepts: A Static Study", "Understand the supplied loader at the level of data flow, memory, API resolution, execution paths, and limits of static evidence.", [
  part("loader-model", "What a Loader Does", "A loader prepares content and transfers control; the details determine its behavior.", [
    paragraph("Loader is a broad term. Legitimate applications also load code dynamically. For this supplied project, distinguish the wrapper, embedded data, transformations, operating-system interactions, and execution trigger. The wrapper name is not evidence that the artifact contains Meterpreter."),
    table("loader-evidence", ["Area", "Observed source features", "What remains unverified"], [
      ["API resolution", "Function pointers, GetProcAddress, and dynamically resolved APIs", "The exact runtime-resolved addresses and calls"],
      ["Data preparation", "Embedded data and transformation/decryption logic", "The behavior of the resulting bytes"],
      ["Memory", "Allocation, mapping, and protection-related paths", "Which path executes and what protection history results"],
      ["Invocation", "Callback-oriented branches and a thread-based fallback", "Successful execution and session creation"],
      ["Environment checks", "Debugger, timing, and parent-process checks", "Reliability and effect in any particular environment"]
    ])
  ]),
  part("security-claims", "Read Claims Against Evidence", "API hiding or encryption does not remove the eventual behavior.", [
    paragraph("The source contains interaction with AMSI-related code and environment checks. These are relevant to defensive analysis because they may affect inspection and which paths run. This note identifies their presence; it does not reproduce patch bytes or provide a bypass implementation."),
    paragraph("Dynamic API lookup may reduce the completeness of a simple import listing. Other static evidence and runtime events can remain. Mapping the same memory through different views also does not, by itself, establish invisibility or success."),
    paragraph("A timing difference may reflect many conditions. A comment or printed label saying sandbox detected is not independent proof that a sandbox was present. The thread fallback is described as guaranteed in a comment, but no source comment can guarantee execution across all architectures, permissions, or protection settings.")
  ]),
  part("study-report", "Build a Static Reading Report", "Write observed, inferred, and unknown as separate categories.", [
    bullets("Observed: cite a source function or call and describe what its arguments request.", "Inferred: state the likely purpose and explain which observation supports it.", "Unknown: state what would require runtime evidence or a verified build match.", "Record artifact hashes separately from source review. Source and a shipped binary are not automatically identical."),
    paragraph("The archive contains source and build artifacts. These notes are based on source inspection only; there is no executed sample, measured detection rate, or proof that the built artifact matches the reviewed source."),
    { type: "context-links", links: [{ label: "Callback execution", href: "/notes/security/meterpreter/callback-execution/" }, { label: "Encoding and analysis basics", href: "/notes/security/msfvenom/basics/" }] }
  ])
]);

attachStudyDiagram(callbackExecutionNote, "callback-meaning", "study-callback", "A function callback is an API contract", "An application registers a callback with an API. The API invokes that function for an event. This function call does not imply any network connection.");
attachStudyDiagram(loaderAnalysisNote, "loader-model", "study-loader", "Read the artifact, code paths, and claims separately", "Inspect the source artifact, identify transformations and API use, then separate observed facts from inference and runtime unknowns.");

callbackExecutionNote.folderTitle = "MSFVenom";
loaderAnalysisNote.folderTitle = "MSFVenom";
