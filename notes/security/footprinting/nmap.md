# Nmap · Reading a network report

> Read a saved Nmap report in seven parts. Separate what responded, which ports the report covers and how the results were saved.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/footprinting/nmap/
- **Markdown URL:** https://eng-asl.com/notes/security/footprinting/nmap.md
- **Category:** Security / Footprinting
- **Published:** 2026-12-05
- **Updated:** 2026-12-10
- **Ports:** TCP and UDP
- **Daemon:** Not applicable
- **Tags:** Security, Nmap, TCP, UDP

## 01. Host Discovery

### How is the report organized?

The handwritten mnemonic `DsP TPo t` follows the seven fields in the report header.

| No. | Field |
| --- | --- |
| 01 | Host Discovery |
| 02 | Scan Type |
| 03 | Ports |
| 04 | Timing Template |
| 05 | Packet Options |
| 06 | Output |
| 07 | Target |

### What does a ping tell us?

Ping checks whether a host responds to an ICMP Echo Request. A reply records a successful exchange. Silence alone cannot tell us whether the machine was offline or the message was lost or blocked.

#### Diagram: ICMP echo request and reply

Host A sends an echo request to Host B. Host B sends the reply back to Host A.

Illustration URL: https://eng-asl.com/media/notes/security/figures/echo.svg

### Where does ARP fit?

Address Resolution Protocol (ARP) associates an IPv4 address with a link-layer address on the local network. Routers do not forward an Ethernet ARP broadcast to a remote network.

A report can also contain TCP and UDP observations. A host’s availability and the state of an individual service are different questions.

## 02. Scan Types

### TCP connections

A TCP connection begins with a three-way handshake. The client and server exchange initial sequence numbers and acknowledge them. The final acknowledgement completes the connection.

#### Diagram: A complete TCP connection

The client and server exchange SYN, SYN/ACK and ACK to establish a TCP connection.

Illustration URL: https://eng-asl.com/media/notes/security/figures/tcp.svg

The terms TCP Connect and TCP SYN describe different kinds of records in a report. A completed connection and an initial exchange carry different amounts of evidence.

### What are raw-packet privileges?

These are operating system permissions for working directly with network packets. Ordinary applications usually ask the operating system to manage their connections.

### How is UDP different?

UDP carries independent datagrams. There is no connection handshake. Whether an application sends a reply depends on its own protocol, so a missing reply leaves the outcome uncertain.

#### Diagram: UDP carries independent messages

A client sends a datagram. The service may send a separate response. UDP has no connection handshake.

Illustration URL: https://eng-asl.com/media/notes/security/figures/udp.svg

## 03. Ports

A port number identifies an endpoint within a transport protocol. Read it alongside TCP or UDP, the reported state and the service label.

#### Diagram: Four entries in one example report

The example report lists SSH and HTTP as open. HTTPS and MySQL are listed as closed.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ports.svg

| Report entry | What it means |
| --- | --- |
| Open | A service was accepting traffic at that endpoint during the observation. |
| Closed | No service was listening there at the time. |
| Not listed | The report may cover only a selection of ports or summarize some entries elsewhere. |

A service label is a conventional association. For instance, 443 is commonly associated with HTTPS. The number by itself cannot identify the software running there.

## 04. Timing Templates

The handwritten notes list this field without covering timing templates.

## 05. Packet Options

The handwritten notes list this field without covering individual packet options.

## 06. Output Options

The same observations can appear in several files. The extension helps you choose the right one for the task.

#### Diagram: One report in three formats

Files with the same base name contain normal text, XML and grepable records for the same observation.

Illustration URL: https://eng-asl.com/media/notes/security/figures/reports.svg

| Format | File | Use |
| --- | --- | --- |
| Normal | scan.nmap | Read the human-readable report. |
| XML | scan.xml | Import structured records or render them as an HTML report. |
| Grepable | scan.gnmap | Read compact, line-oriented records organized by host. |

When all three formats are saved together, they share the same base name. Three files can describe a single observation.

## 07. Target Specification

The handwritten notes include the target in the overview and do not cover it separately.
