import type { SecurityNoteEntry } from "@/types/security-notes";
import { diagram, figure, h, p, part, table } from "../reading";

export const nmapNote: SecurityNoteEntry = {
  slug: "nmap", folderSlug: "footprinting", folderTitle: "Footprinting",
  title: "Nmap · Reading a network report",
  summary: "Read a saved Nmap report in seven parts. Separate what responded, which ports the report covers and how the results were saved.",
  publishedAt: "2026-12-05", updatedAt: "2026-12-10", difficulty: "Foundations", readingTime: 4,
  tags: ["Security", "Nmap", "TCP", "UDP"], protocolBadge: "Network reports",
  ports: "TCP and UDP", daemon: "Not applicable", quickFacts: [], inspectors: {}, references: [],
  diagrams: [
    diagram("echo", "host-discovery", "ICMP echo request and reply", "Host A sends an echo request to Host B. Host B sends the reply back to Host A."),
    diagram("tcp", "tcp-scans", "A complete TCP connection", "The client and server exchange SYN, SYN/ACK and ACK to establish a TCP connection."),
    diagram("udp", "tcp-scans", "UDP carries independent messages", "A client sends a datagram. The service may send a separate response. UDP has no connection handshake."),
    diagram("ports", "ports", "Four entries in one example report", "The example report lists SSH and HTTP as open. HTTPS and MySQL are listed as closed."),
    diagram("reports", "output", "One report in three formats", "Files with the same base name contain normal text, XML and grepable records for the same observation.")
  ],
  parts: [
    part("host-discovery", "01. Host Discovery", [
      h("How is the report organized?"),
      p("The handwritten mnemonic `DsP TPo t` follows the seven fields in the report header."),
      table("report-fields", ["No.", "Field"], [
        ["01", "Host Discovery"], ["02", "Scan Type"], ["03", "Ports"],
        ["04", "Timing Template"], ["05", "Packet Options"], ["06", "Output"], ["07", "Target"]
      ]),
      h("What does a ping tell us?"),
      p("Ping checks whether a host responds to an ICMP Echo Request. A reply records a successful exchange. Silence alone cannot tell us whether the machine was offline or the message was lost or blocked."),
      figure("echo"),
      h("Where does ARP fit?"),
      p("Address Resolution Protocol (ARP) associates an IPv4 address with a link-layer address on the local network. Routers do not forward an Ethernet ARP broadcast to a remote network."),
      p("A report can also contain TCP and UDP observations. A host’s availability and the state of an individual service are different questions.")
    ]),
    part("tcp-scans", "02. Scan Types", [
      h("TCP connections"),
      p("A TCP connection begins with a three-way handshake. The client and server exchange initial sequence numbers and acknowledge them. The final acknowledgement completes the connection."),
      figure("tcp"),
      p("The terms TCP Connect and TCP SYN describe different kinds of records in a report. A completed connection and an initial exchange carry different amounts of evidence."),
      h("What are raw-packet privileges?"),
      p("These are operating system permissions for working directly with network packets. Ordinary applications usually ask the operating system to manage their connections."),
      h("How is UDP different?"),
      p("UDP carries independent datagrams. There is no connection handshake. Whether an application sends a reply depends on its own protocol, so a missing reply leaves the outcome uncertain."),
      figure("udp")
    ]),
    part("ports", "03. Ports", [
      p("A port number identifies an endpoint within a transport protocol. Read it alongside TCP or UDP, the reported state and the service label."),
      figure("ports"),
      table("port-coverage", ["Report entry", "What it means"], [
        ["Open", "A service was accepting traffic at that endpoint during the observation."],
        ["Closed", "No service was listening there at the time."],
        ["Not listed", "The report may cover only a selection of ports or summarize some entries elsewhere."]
      ]),
      p("A service label is a conventional association. For instance, 443 is commonly associated with HTTPS. The number by itself cannot identify the software running there.")
    ]),
    part("timing", "04. Timing Templates", [], "The handwritten notes list this field without covering timing templates."),
    part("packets", "05. Packet Options", [], "The handwritten notes list this field without covering individual packet options."),
    part("output", "06. Output Options", [
      p("The same observations can appear in several files. The extension helps you choose the right one for the task."),
      figure("reports"),
      table("nmap-output-formats", ["Format", "File", "Use"], [
        ["Normal", "scan.nmap", "Read the human-readable report."],
        ["XML", "scan.xml", "Import structured records or render them as an HTML report."],
        ["Grepable", "scan.gnmap", "Read compact, line-oriented records organized by host."]
      ]),
      p("When all three formats are saved together, they share the same base name. Three files can describe a single observation.")
    ]),
    part("target", "07. Target Specification", [], "The handwritten notes include the target in the overview and do not cover it separately.")
  ]
};
