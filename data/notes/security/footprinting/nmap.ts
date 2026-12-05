import type { SecurityNoteEntry } from "@/types/security-notes";

export const nmapNote: SecurityNoteEntry = {
  slug: "nmap",
  folderSlug: "footprinting",
  folderTitle: "Footprinting",
  title: "Nmap: Host Discovery and Port Scanning",
  summary: "Read host discovery responses, follow the TCP handshake and interpret the port states in an Nmap report.",
  publishedAt: "2026-12-05",
  updatedAt: "2026-12-05",
  difficulty: "Foundations",
  readingTime: 5,
  tags: ["Security", "Nmap", "TCP", "Footprinting"],
  protocolBadge: "Network discovery",
  ports: "TCP and UDP",
  daemon: "Not applicable",
  quickFacts: [],
  inspectors: {},
  references: [],
  diagrams: [
    {
      id: "tcp-handshake", partId: "tcp-scans", figLabel: "TCP",
      title: "The TCP three-way handshake", summary: "", keyPoints: [],
      imageSrc: "/media/notes/security/footprinting/nmap/tcp-handshake.svg",
      swapPath: "public/media/notes/security/footprinting/nmap/tcp-handshake.svg",
      alt: "The client sends SYN, the server replies with SYN-ACK, and the client sends ACK to complete the connection."
    },
    {
      id: "syn-responses", partId: "tcp-scans", figLabel: "SYN",
      title: "Port states in a SYN scan", summary: "", keyPoints: [],
      imageSrc: "/media/notes/security/footprinting/nmap/syn-responses.svg",
      swapPath: "public/media/notes/security/footprinting/nmap/syn-responses.svg",
      alt: "After a SYN probe, SYN-ACK indicates open and RST indicates closed. Silence after retries or certain ICMP errors are classified as filtered."
    }
  ],
  parts: [
    {
      id: "host-discovery", shortTitle: "Host discovery", title: "Host discovery",
      intro: "Ping checks whether a host responds to an ICMP echo request. A host can be online even when echo requests are blocked.",
      diagramIds: [],
      blocks: [
        { type: "paragraph", text: "Host discovery asks which machines respond. Port scanning asks which services are reachable on each machine. A closed port can still be evidence that the machine is up." },
        {
          type: "comparison-table", id: "nmap-discovery", columns: ["Probe", "What a reply tells you"],
          rows: [
            { cells: ["ICMP echo", "An echo reply confirms that the host responded."] },
            { cells: ["ARP", "An IPv4 host can answer on the same Ethernet network. Routers do not forward ARP requests."] },
            { cells: ["TCP", "A SYN-ACK or reset can establish that the host responded, even when the port is closed."] },
            { cells: ["UDP", "A UDP reply or ICMP port-unreachable message is evidence of a response. Silence is inconclusive."] }
          ]
        },
        { type: "paragraph", text: "With `-sn`, Nmap performs host discovery only. With `-Pn`, it skips discovery and treats the specified hosts as online." }
      ]
    },
    {
      id: "tcp-scans", shortTitle: "TCP scans", title: "TCP connect and SYN scans",
      intro: "A TCP connect scan (`-sT`) uses the operating system's connection function. When a port accepts the connection, the client and server complete the three-way handshake.",
      diagramIds: ["tcp-handshake", "syn-responses"],
      blocks: [
        { type: "diagram-embed", diagramIds: ["tcp-handshake"], disableZoom: true, hideSummary: true },
        { type: "subheading", text: "How a SYN scan reads the reply" },
        { type: "paragraph", text: "A SYN scan (`-sS`) sends the first packet and classifies the response. On an open port, the scanner receives SYN-ACK and ends the attempt with a reset before completing the handshake. This is why it is called half-open. Sending raw TCP packets normally requires elevated privileges." },
        { type: "diagram-embed", diagramIds: ["syn-responses"], disableZoom: true, hideSummary: true }
      ]
    },
    {
      id: "udp-ack", shortTitle: "UDP and ACK", title: "UDP and ACK scan results",
      intro: "", diagramIds: [],
      blocks: [
        {
          type: "comparison-table", id: "nmap-udp-ack-results", columns: ["Scan", "How to read the result"],
          rows: [
            { cells: ["UDP", "A UDP reply indicates an open port. An ICMP port-unreachable reply indicates a closed port. After retries, silence is reported as `open|filtered` because both an open service and a filter can drop the probe."] },
            { cells: ["TCP ACK", "A reset indicates `unfiltered`. Silence or certain ICMP errors indicate `filtered`. This scan cannot distinguish open ports from closed ones."] }
          ]
        }
      ]
    },
    {
      id: "ports", shortTitle: "Ports", title: "Which ports were checked?",
      intro: "Read the port selection before interpreting a report. A port outside that selection has no result.",
      diagramIds: [],
      blocks: [
        {
          type: "comparison-table", id: "nmap-port-selection", columns: ["Option", "Selection"],
          rows: [
            { cells: ["-p", "A single port (`80`), a comma-separated list (`22,80,443`) or a range (`1-1000`)."] },
            { cells: ["-r", "Visit the selected ports in consecutive order."] },
            { cells: ["--top-ports", "Select the requested number of most frequently seen ports."] },
            { cells: ["-F", "Fast scan. With the standard service database, check the 100 most common ports per scanned protocol."] }
          ]
        }
      ]
    },
    {
      id: "scan-settings", shortTitle: "Scan settings", title: "Read the scan settings",
      intro: "The command at the top of a saved report records the discovery mode, scan type, ports, timing, packet options, output and target. Read those settings alongside the results.",
      diagramIds: [], blocks: [
        { type: "subheading", text: "Timing and packets" },
        { type: "paragraph", text: "The timing template controls how quickly Nmap sends probes and how long it waits for replies. T3 is the normal default. A busy link can lose probes or replies, so consider network load when comparing two reports." },
        { type: "paragraph", text: "Packet settings can change fragmentation or the amount of data in a probe. A packet capture can therefore contain several IP fragments belonging to one probe." },
        { type: "subheading", text: "Other scan types" },
        { type: "paragraph", text: "FIN, NULL and Xmas scans use different combinations of TCP flags. A silent port can be open or filtered. With idle or decoy scans, the source addresses seen in the capture are insufficient on their own to identify the originating scanner." },
        { type: "subheading", text: "Nmap Scripting Engine" },
        { type: "paragraph", text: "NSE adds script results to a scan report. Categories describe the purpose of a script, such as authentication checks or vulnerability checks. Read the individual script output to see what it actually observed." }
      ]
    },
    {
      id: "output", shortTitle: "Save results", title: "Save the results",
      intro: "", diagramIds: [],
      blocks: [
        {
          type: "comparison-table", id: "nmap-output-formats", columns: ["Option", "Output"],
          rows: [
            { cells: ["-oN", "Normal text report for reading."] },
            { cells: ["-oX", "XML for importing into other tools."] },
            { cells: ["-oG", "Grepable text with a compact host record."] },
            { cells: ["-oA", "Save normal, XML and grepable reports with the same filename prefix."] }
          ]
        },
        { type: "paragraph", text: "Prefer the handwritten version? Download the six-page PDF, or choose Word for an editable copy of this article." },
        { type: "context-links", links: [
          { label: "Handwritten notes (PDF)", href: "/media/notes/security/footprinting/nmap/handwritten-notes.pdf", download: true },
          { label: "Typed notes (Word)", href: "/media/notes/security/footprinting/nmap/nmap-notes.docx", download: true }
        ] }
      ]
    }
  ]
};
