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
  slug, folderSlug: "meterpreter", folderTitle: "Meterpreter", title, summary,
  publishedAt: "2026-12-02", updatedAt: "2026-12-02", difficulty: "Study Reference", readingTime: 8,
  tags: ["Security", "Meterpreter", "Metasploit", "Study"], protocolBadge: "Study Notes", ports: "Lab-specific", daemon: "Metasploit Framework",
  authorAttributionNote: "Personal study examples use isolated virtual machines. Source-analysis observations are identified separately from runtime evidence.",
  quickFacts: [], diagrams: [], inspectors: {}, parts,
  references: [{ label: "Metasploit documentation", href: "https://docs.metasploit.com/" }]
});

export const meterpreterBasicsNote = makeNote("basics", "Meterpreter Basics", "Sessions, command context, architecture, extensions, and the privileges you actually have.", [
  part("mental-model", "What a Meterpreter Session Represents", "A session is an established control channel; a job is work running in the framework.", [
    table("session-contexts", ["Context", "Where commands run", "Evidence"], [
      ["Kali terminal", "Local operating system", "Local processes and files"],
      ["msfconsole", "Metasploit framework", "Selected modules, jobs, and session list"],
      ["Meterpreter", "An established session on the lab VM", "Session identity and supported commands"],
      ["Windows shell", "The current Windows process context", "Windows commands with inherited rights"]
    ]),
    paragraph("A Meterpreter channel uses its own protocol and features. A plain command shell exchanges command input and output. Netcat is not a Meterpreter protocol handler."),
    { type: "context-links", links: [{ label: "Callbacks & Handlers", href: "/notes/security/meterpreter/callbacks-handlers/" }] }
  ]),
  part("session-basics", "List, Enter, Inspect, and Background", "Check which prompt you are using before entering a command.", [
    terminal("meterpreter-console", "Find and enter an existing session", "MSFCONSOLE", ["sessions", "sessions -i 1"]),
    { type: "code-sample", caption: "Inside an existing Meterpreter session", lines: ["help", "sysinfo", "getuid", "shell", "background"] },
    bullets("Use the actual Session ID from your session list; 1 is only an example.", "sysinfo describes the system; getuid reports the security context of the session. Neither command grants privileges.", "shell enters the operating-system command shell. Use its exit command to return when supported; background at the Meterpreter prompt returns to msfconsole without terminating the session.", "Backgrounding is different from ending the session. Confirm the session list after either action.")
  ]),
  part("architecture", "Architecture and Payload Compatibility", "Match the execution process, payload, transport, and handler.", [
    paragraph("An x64 operating system can host some x86 processes, but this does not make every x86 or x64 payload interchangeable. Confirm both the OS and process architecture and the selected payload requirements. Legacy XP examples often use x86; verify the actual VM."),
    table("payload-packaging", ["Term", "Meaning"], [["Staged", "A small stager establishes the path and retrieves a stage."], ["Stageless", "The payload arrives as one delivery unit."], ["Command shell", "OS command stream; use a compatible shell receiver."], ["Meterpreter", "Structured session protocol; use a matching Metasploit handler."]])
  ]),
  part("extensions", "Extensions and Privilege Context", "An extension adds capabilities to a session; it does not create authority.", [
    paragraph("Load a supported extension inside Meterpreter, then inspect its help. Kiwi is based on Mimikatz and concerns credential material; Stdapi supplies ordinary system interaction. Espia is a legacy screen-capture extension; modern Meterpreter commonly supplies screenshot through Stdapi."),
    bullets("Privilege escalation means obtaining higher rights. Creating a user with existing administrative rights is not, by itself, privilege escalation.", "SAM concerns local accounts and password hashes. Active Directory domain account storage is a different topic involving NTDS.dit on a domain controller.", "A successful API call, loaded extension, or open session does not prove that every operation is permitted."),
    { type: "context-links", links: [{ label: "Framework: extensions and Windows stores", href: "/notes/security/metasploit/framework/#part-post-exploitation-extensions" }, { label: "Pivoting & Lateral Movement", href: "/notes/security/post-exploitation/pivoting-lateral-movement/" }] }
  ])
]);

export const callbacksHandlersNote = makeNote("callbacks-handlers", "Callbacks & Handlers", "Bind versus reverse TCP, inbound and outbound, matching receivers, and a handler that survives its first session.", [
  part("directions", "Who Listens and Who Connects?", "Inbound and outbound describe traffic relative to a specific endpoint.", [
    table("direction-matrix", ["Model", "Tester / Kali (left)", "Target / Windows (right)", "Connection initiator"], [
      ["Bind", "Connects outbound", "Listens; receives inbound", "Tester → target"],
      ["Reverse", "Listens; receives inbound", "Connects outbound", "Target → tester"]
    ]),
    paragraph("Keep the tester left and the target right in both drawings. Once TCP is established, data can flow both ways. Reverse connections still depend on routing, egress filtering, and listener reachability; the direction alone does not bypass a firewall."),
    { type: "context-links", links: [{ label: "Shell direction diagram", href: "/notes/security/metasploit/framework/#part-bind-reverse-shells" }] }
  ]),
  part("matching", "Match the Callback to the Receiver", "The transport and payload protocol must agree on both sides.", [
    table("endpoint-fields", ["Field", "Meaning in this reverse TCP example", "Check"], [
      ["PAYLOAD", "The session protocol and packaging", "Meterpreter versus shell; staged versus stageless"],
      ["LHOST", "Callback address reachable from the lab target", "A lab interface address, not an unrelated interface or target-side loopback"],
      ["LPORT", "Callback destination / handler listening port", "The same port and an available local binding"]
    ]),
    paragraph("A plain shell receiver such as Netcat cannot perform the stage exchange and Meterpreter protocol handling just because the TCP port matches. A file named .exe does not tell you which protocol it contains.")
  ]),
  part("handler", "Configure a Lab Handler", "The handler receives a compatible payload connection; it does not exploit the target by itself.", [
    terminal("handler-lab", "Reverse TCP handler for an isolated Windows VM", "MSFCONSOLE", [
      "use exploit/multi/handler", "set PAYLOAD windows/meterpreter/reverse_tcp", "set LHOST 192.168.56.10", "set LPORT 4242", "set ExitOnSession false", "show options", "exploit -j", "jobs", "sessions"
    ]),
    paragraph("192.168.56.10 and 4242 are illustrative lab endpoint values. Confirm reachability and the exact payload used by your VM. The receiver alone creates no session: the corresponding lab payload must run and successfully initialize its connection.")
  ]),
  part("exit-on-session", "ExitOnSession, Jobs, and Sessions", "Continuing to listen and running in the background are separate settings.", [
    table("handler-lifecycle", ["Setting / action", "Effect", "Does not imply"], [
      ["ExitOnSession false", "Keep the handler available after creating a session", "Persistence, guaranteed reconnection, or infinite session lifetime"],
      ["exploit -j", "Run the module as a background job", "A session already exists"],
      ["background", "Leave an active session interactive view", "The session was terminated"],
      ["Close a session", "End that session", "The handler job has stopped"]
    ]),
    paragraph("Test a second independent connection, then check both jobs and sessions. A surviving listener does not guarantee another session if a process stops, cannot reach it, or uses a different protocol. End the handler job separately when finished.")
  ]),
  part("ports-detection", "Ports Are Endpoints, Not Stealth Settings", "Changing 4444 is not evidence that a connection will evade detection.", [
    paragraph("Choose an unused port that fits the lab network policy. Ports such as 1080, 1090, 2000, or 4242 have no universal concealment property. Detection may use protocol bytes, traffic behavior, process context, and reputation; port-independent protocol inspection exists."),
    paragraph("Distinguish firewall policy (whether the connection is allowed) from IDS/IPS or endpoint classification (what behavior the system observes). A permitted connection can still be recorded or detected.")
  ])
]);
callbacksHandlersNote.references = [
  { label: "Rapid7 handler example (legacy generator section)", href: "https://docs.rapid7.com/metasploit/use-meterpreter-locally-without-an-exploit/", detail: "Handler lifecycle example; its msfpayload generation instructions are historical." },
  { label: "Zeek protocol detection independent of ports", href: "https://docs.zeek.org/en/v6.2.1/logs/dpd.html" }
];

export const msfvenomBasicsNote = makeNote("basics", "MSFVenom: Payloads, Formats & Encoding", "Understand generation options, bad characters, NOP sleds, iterations, variable names, and what detection results can actually establish.", [
  part("options", "Read the Options by Their Actual Purpose", "Payload selection, encoding, and output formatting solve different problems.", [
    table("venom-options", ["Option", "Purpose"], [
      ["-p", "Select the payload; it is not always a reverse shell."], ["-a / --platform", "Select compatible architecture and platform."],
      ["-f / -o", "Choose output format and destination file."], ["-e", "Select an encoder."], ["-b", "Specify byte constraints for the payload."],
      ["-i", "Number of encoder iterations."], ["-n", "Prepend a NOP sled of the specified byte length."], ["--pad-nops", "Treat the NOP setting as a total payload size and compute the prepended amount."],
      ["-s / --encoder-space", "Limit payload or encoded payload size."], ["-v / --var-name", "Choose an identifier for supported source output formats."], ["-c", "Include additional win32 shellcode; compatibility still matters."]
    ]),
    terminal("venom-inventory", "Inspect the installed catalog", "LINUX", ["msfvenom --help", "msfvenom --list payloads", "msfvenom --list formats", "msfvenom --list archs", "msfvenom --list encoders"])
  ]),
  part("formats", "Payload Bytes and File Format", "Source representation is not a complete execution harness.", [
    table("payload-formats", ["Output", "What it represents"], [["exe", "Windows executable container"], ["elf", "Linux executable container"], ["macho", "Mach-O container; platform and architecture support must be checked"], ["raw", "Payload bytes without a source-language wrapper"], ["python", "Source-language representation of bytes; a byte variable alone does not execute itself"]]),
    paragraph("OS, process architecture, payload protocol, packaging, and output container must all fit. Historical x86 macOS examples do not establish compatibility with modern Macs. A .php or .py filename alone does not identify the actual payload or guarantee that it will run."),
    terminal("venom-nonnetwork-example", "A simple non-network format study", "LINUX", ["msfvenom -p windows/messagebox --list-options", "msfvenom -p windows/messagebox TEXT=Study TITLE=Demo -f exe -o study-message.exe"]),
    paragraph("Inspect the selected module's available options before generation. This example produces a message-box artifact for a disposable compatible Windows VM; it is not a network shell. Compare the reported payload byte count with the saved container size.")
  ]),
  part("badchars", "Bad Characters Are Transport Constraints", "A bad byte is defined by the input path, not by an antivirus blacklist.", [
    paragraph("A byte can terminate, truncate, escape, or otherwise change input before it reaches the intended buffer. The list must come from analysis of that specific application and delivery path."),
    table("byte-meaning", ["Notation", "Value", "Why it may matter"], [["\\x00", "0 (null byte)", "May terminate a C string."], ["\\xff", "255", "An example byte, not universally forbidden."], ["\\x0a / \\x0d", "Line feed / carriage return", "May delimit records in a text protocol."]]),
    paragraph("Do not copy a bad-character list just because a slide uses it. An encoder tries to satisfy the constraints while retaining decodability in the intended execution context.")
  ]),
  part("nops", "NOP Sleds and Size Limits", "NOPs are executable instructions, not fake PE header text.", [
    paragraph("NOP means no operation. A sled historically gives some memory exploits a larger landing area before control reaches the useful instructions. The exact encoding and suitability depend on the architecture and exploit context."),
    paragraph("There is no universal recommended NOP count. Available buffer space, control-flow layout, and maximum payload size determine whether any sled is useful. Large padding can break the artifact or exceed the allowed space. Payload size and final executable or source-file size are different measurements."),
    paragraph("Growing a file to 100–200 MB does not establish that an antivirus will skip it. A size limit, timeout, parser failure, and a completed clean scan are distinct outcomes. File size alone cannot demonstrate safety or successful evasion.")
  ]),
  part("encoding", "Encoding, Iterations, and Variable Names", "An encoder is not a guarantee of detection bypass.", [
    paragraph("Encoding transforms bytes and commonly introduces a decoder stub. Encryption uses a cryptographic design and key; a built-in decoder or decryptor does not make behavior invisible. Shikata Ga Nai is a well-known historical x86 encoder, not proof of present-day invisibility."),
    paragraph("Repeated iterations may add decoder overhead and increase size or execution complexity. More iterations do not imply fewer detections. The supported limit and output size depend on the encoder and configured space, not a universal magic number."),
    paragraph("--var-name changes an identifier such as buf in supported source output. It can change the text and hash without changing the eventual payload behavior. A firewall does not universally block a program because its variable is named buf."),
    { type: "term-chips", title: "Quick definitions", chipIds: ["static-analysis", "dynamic-analysis", "detection-result"] }
  ]),
  part("transfer-hid", "Downloads, PowerShell, and HID", "Serving a file, downloading it, and executing it are separate events.", [
    paragraph("A local HTTP server serves files to a client. It does not upload a file to Windows by itself. The Windows client must request the correct address, port, and filename; a download alone does not execute the file."),
    terminal("study-file-server", "Serve a dedicated directory containing only study.txt", "LINUX", ["python3 -m http.server 8000 --bind 192.168.56.10"]),
    { type: "code-sample", caption: "On the lab Windows VM: download a harmless text file", lines: ["Invoke-WebRequest -Uri 'http://192.168.56.10:8000/study.txt' -OutFile '.\\study.txt'"] },
    paragraph("The example uses Windows PowerShell on a compatible modern Windows VM; it is not an XP command. Match the URL port to the server. If a tutorial starts its server on one port and omits that port in the URL, it is addressing a different endpoint. Stop the server when done."),
    paragraph("A microcontroller can emulate a Human Interface Device such as a keyboard. That describes how input reaches the host, not whether the resulting script or process is inspected. Removable-storage policies and HID installation policies cover different device categories. PowerShell content and resulting activity can still be inspected by AMSI, antivirus, and endpoint monitoring."),
    { type: "context-links", links: [{ label: "Microsoft: AMSI and script inspection", href: "https://learn.microsoft.com/en-us/windows/win32/amsi/how-amsi-helps" }] }
  ]),
  part("analysis", "Static Analysis, Dynamic Analysis, and Privacy", "A result describes one test under specific conditions.", [
    table("analysis-types", ["Method", "Definition", "Evidence"], [["Static", "Inspect an artifact without executing it.", "Hashes, strings, headers, imports, source, disassembly, rules."], ["Dynamic", "Observe execution inside a controlled environment.", "Process, memory, files, registry, network, and security events."]]),
    paragraph("A static non-detection says nothing conclusive about later behavioral detection. Record the file hash, tool and engine version, signature version, scan type, settings, time, and whether the scan completed. A Linux scanner is useful for its own engine; it does not reproduce every Windows Defender runtime sensor."),
    paragraph("Standard VirusTotal uploads may be shared with security vendors and customers. Keep private study artifacts local unless you intend that sharing. Private Scanning is a separate service and does not provide the usual multi-antivirus verdicts. No scanner result guarantees future undetectability."),
    { type: "context-links", links: [{ label: "Callback execution: static reading", href: "/notes/security/meterpreter/callback-execution/" }, { label: "Loader: static reading", href: "/notes/security/meterpreter/loader-analysis/" }] }
  ])
]);
msfvenomBasicsNote.folderSlug = "msfvenom";
msfvenomBasicsNote.folderTitle = "MSFVenom";
msfvenomBasicsNote.inspectors = {
  "static-analysis": { id: "static-analysis", label: "Static analysis", category: "Concept", shortDefinition: "Examine an artifact without running it.", details: ["Source, imports, bytes, metadata, strings, and disassembly describe possible behavior, not a recorded execution."] },
  "dynamic-analysis": { id: "dynamic-analysis", label: "Dynamic analysis", category: "Concept", shortDefinition: "Observe the artifact while it executes in a controlled environment.", details: ["The exercised path depends on environment, inputs, timing, and permissions."] },
  "detection-result": { id: "detection-result", label: "Detection result", category: "Concept", shortDefinition: "A verdict for a particular artifact, test, engine, and time.", details: ["Not detected, not scanned, failed scan, and detected are different results."] }
};
msfvenomBasicsNote.references = [
  { label: "MSFVenom options (Rapid7 source)", href: "https://github.com/rapid7/metasploit-framework/blob/master/msfvenom" },
  { label: "Payload generator (Rapid7 source)", href: "https://github.com/rapid7/metasploit-framework/blob/master/lib/msf/core/payload_generator.rb" },
  { label: "Encoded payloads and antivirus", href: "https://docs.rapid7.com/metasploit/encoded-payloads-bypassing-anti-virus/" },
  { label: "VirusTotal Private Scanning", href: "https://docs.virustotal.com/docs/private-scanning" }
];

export const callbackExecutionNote = makeNote("callback-execution", "Callback Execution: A Static Study", "Distinguish a Windows function callback from a network callback and read the supplied project as evidence, not as a promise of invisibility.", [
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
    { type: "context-links", links: [{ label: "Network callbacks and handlers", href: "/notes/security/meterpreter/callbacks-handlers/" }, { label: "Static versus dynamic analysis", href: "/notes/security/msfvenom/basics/#part-analysis" }] }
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

attachStudyDiagram(meterpreterBasicsNote, "mental-model", "study-session", "Console, session, and operating-system shell", "A blue console selects a gold Meterpreter session, which can enter a green operating-system shell. Jobs and sessions represent different states.");
attachStudyDiagram(callbacksHandlersNote, "directions", "study-handler", "Bind and reverse TCP: fixed hosts and explicit directions", "The blue tester stays left and the gold target stays right. Bind starts tester to target; reverse starts target to tester. Inbound and outbound labels are relative to each host.");
attachStudyDiagram(msfvenomBasicsNote, "options", "study-payload", "Selection, byte constraints, and output format", "Select platform and behavior, account for byte constraints, then choose the output format. Encoding and file size do not establish detection bypass.");
attachStudyDiagram(msfvenomBasicsNote, "analysis", "study-analysis", "Static and dynamic analysis", "An artifact can be examined statically without execution and dynamically by observing an executed path. A failed scan is different from non-detection.");
attachStudyDiagram(callbackExecutionNote, "callback-meaning", "study-callback", "A function callback is an API contract", "An application registers a callback with an API. The API invokes that function for an event. This function call does not imply any network connection.");
attachStudyDiagram(loaderAnalysisNote, "loader-model", "study-loader", "Read the artifact, code paths, and claims separately", "Inspect the source artifact, identify transformations and API use, then separate observed facts from inference and runtime unknowns.");
