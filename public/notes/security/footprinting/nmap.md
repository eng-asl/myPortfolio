# Nmap: Host Discovery and Port Scanning

> Read host discovery responses, follow the TCP handshake and interpret the port states in an Nmap report.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/footprinting/nmap/
- **Markdown URL:** https://eng-asl.com/notes/security/footprinting/nmap.md
- **Category:** Security / Footprinting
- **Published:** 2026-12-05
- **Updated:** 2026-12-05
- **Ports:** TCP and UDP
- **Daemon:** Not applicable
- **Tags:** Security, Nmap, TCP, Footprinting

## Host discovery

Ping checks whether a host responds to an ICMP echo request. A host can be online even when echo requests are blocked.

Host discovery asks which machines respond. Port scanning asks which services are reachable on each machine. A closed port can still be evidence that the machine is up.

| Probe | What a reply tells you |
| --- | --- |
| ICMP echo | An echo reply confirms that the host responded. |
| ARP | An IPv4 host can answer on the same Ethernet network. Routers do not forward ARP requests. |
| TCP | A SYN-ACK or reset can establish that the host responded, even when the port is closed. |
| UDP | A UDP reply or ICMP port-unreachable message is evidence of a response. Silence is inconclusive. |

With `-sn`, Nmap performs host discovery only. With `-Pn`, it skips discovery and treats the specified hosts as online.

## TCP connect and SYN scans

A TCP connect scan (`-sT`) uses the operating system's connection function. When a port accepts the connection, the client and server complete the three-way handshake.

#### Diagram: The TCP three-way handshake

Illustration URL: https://eng-asl.com/media/notes/security/footprinting/nmap/tcp-handshake.svg

Diagram description: The client sends SYN, the server replies with SYN-ACK, and the client sends ACK to complete the connection.

### How a SYN scan reads the reply

A SYN scan (`-sS`) sends the first packet and classifies the response. On an open port, the scanner receives SYN-ACK and ends the attempt with a reset before completing the handshake. This is why it is called half-open. Sending raw TCP packets normally requires elevated privileges.

#### Diagram: Port states in a SYN scan

Illustration URL: https://eng-asl.com/media/notes/security/footprinting/nmap/syn-responses.svg

Diagram description: After a SYN probe, SYN-ACK indicates open and RST indicates closed. Silence after retries or certain ICMP errors are classified as filtered.

## UDP and ACK scan results

| Scan | How to read the result |
| --- | --- |
| UDP | A UDP reply indicates an open port. An ICMP port-unreachable reply indicates a closed port. After retries, silence is reported as `open\|filtered` because both an open service and a filter can drop the probe. |
| TCP ACK | A reset indicates `unfiltered`. Silence or certain ICMP errors indicate `filtered`. This scan cannot distinguish open ports from closed ones. |

## Which ports were checked?

Read the port selection before interpreting a report. A port outside that selection has no result.

| Option | Selection |
| --- | --- |
| -p | A single port (`80`), a comma-separated list (`22,80,443`) or a range (`1-1000`). |
| -r | Visit the selected ports in consecutive order. |
| --top-ports | Select the requested number of most frequently seen ports. |
| -F | Fast scan. With the standard service database, check the 100 most common ports per scanned protocol. |

## Read the scan settings

The command at the top of a saved report records the discovery mode, scan type, ports, timing, packet options, output and target. Read those settings alongside the results.

### Timing and packets

The timing template controls how quickly Nmap sends probes and how long it waits for replies. T3 is the normal default. A busy link can lose probes or replies, so consider network load when comparing two reports.

Packet settings can change fragmentation or the amount of data in a probe. A packet capture can therefore contain several IP fragments belonging to one probe.

### Other scan types

FIN, NULL and Xmas scans use different combinations of TCP flags. A silent port can be open or filtered. With idle or decoy scans, the source addresses seen in the capture are insufficient on their own to identify the originating scanner.

### Nmap Scripting Engine

NSE adds script results to a scan report. Categories describe the purpose of a script, such as authentication checks or vulnerability checks. Read the individual script output to see what it actually observed.

## Save the results

| Option | Output |
| --- | --- |
| -oN | Normal text report for reading. |
| -oX | XML for importing into other tools. |
| -oG | Grepable text with a compact host record. |
| -oA | Save normal, XML and grepable reports with the same filename prefix. |

Prefer the handwritten version? Download the six-page PDF, or choose Word for an editable copy of this article.

- Reference: [Handwritten notes (PDF)](/media/notes/security/footprinting/nmap/handwritten-notes.pdf)

- Reference: [Typed notes (Word)](/media/notes/security/footprinting/nmap/nmap-notes.docx)
