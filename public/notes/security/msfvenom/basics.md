# MSFVenom: Payloads, Formats & Encoding

> Understand generation options, bad characters, NOP sleds, iterations, variable names, and what detection results can actually establish.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/msfvenom/basics/
- **Markdown URL:** https://eng-asl.com/notes/security/msfvenom/basics.md
- **Category:** Security / MSFVenom
- **Published:** 2026-12-02
- **Updated:** 2026-12-02
- **Ports:** Lab-specific
- **Daemon:** Metasploit Framework
- **Tags:** Security, Meterpreter, Metasploit, Study

## Read the Options by Their Actual Purpose

**Key takeaway:** Payload selection, encoding, and output formatting solve different problems.

#### Diagram: Selection, byte constraints, and output format

Select platform and behavior, account for byte constraints, then choose the output format. Encoding and file size do not establish detection bypass.

Diagram description: Select platform and behavior, account for byte constraints, then choose the output format. Encoding and file size do not establish detection bypass.

| Option | Purpose |
| --- | --- |
| -p | Select the payload; it is not always a reverse shell. |
| -a / --platform | Select compatible architecture and platform. |
| -f / -o | Choose output format and destination file. |
| -e | Select an encoder. |
| -b | Specify byte constraints for the payload. |
| -i | Number of encoder iterations. |
| -n | Prepend a NOP sled of the specified byte length. |
| --pad-nops | Treat the NOP setting as a total payload size and compute the prepended amount. |
| -s / --encoder-space | Limit payload or encoded payload size. |
| -v / --var-name | Choose an identifier for supported source output formats. |
| -c | Include additional win32 shellcode; compatibility still matters. |

**Inspect the installed catalog**

```bash
$ msfvenom --help
$ msfvenom --list payloads
$ msfvenom --list formats
$ msfvenom --list archs
$ msfvenom --list encoders
```

## Payload Bytes and File Format

**Key takeaway:** Source representation is not a complete execution harness.

| Output | What it represents |
| --- | --- |
| exe | Windows executable container |
| elf | Linux executable container |
| macho | Mach-O container; platform and architecture support must be checked |
| raw | Payload bytes without a source-language wrapper |
| python | Source-language representation of bytes; a byte variable alone does not execute itself |

OS, process architecture, payload protocol, packaging, and output container must all fit. Historical x86 macOS examples do not establish compatibility with modern Macs. A .php or .py filename alone does not identify the actual payload or guarantee that it will run.

**A simple non-network format study**

```bash
$ msfvenom -p windows/messagebox --list-options
$ msfvenom -p windows/messagebox TEXT=Study TITLE=Demo -f exe -o study-message.exe
```

Inspect the selected module's available options before generation. This example produces a message-box artifact for a disposable compatible Windows VM; it is not a network shell. Compare the reported payload byte count with the saved container size.

## Bad Characters Are Transport Constraints

**Key takeaway:** A bad byte is defined by the input path, not by an antivirus blacklist.

A byte can terminate, truncate, escape, or otherwise change input before it reaches the intended buffer. The list must come from analysis of that specific application and delivery path.

| Notation | Value | Why it may matter |
| --- | --- | --- |
| \x00 | 0 (null byte) | May terminate a C string. |
| \xff | 255 | An example byte, not universally forbidden. |
| \x0a / \x0d | Line feed / carriage return | May delimit records in a text protocol. |

Do not copy a bad-character list just because a slide uses it. An encoder tries to satisfy the constraints while retaining decodability in the intended execution context.

## NOP Sleds and Size Limits

**Key takeaway:** NOPs are executable instructions, not fake PE header text.

NOP means no operation. A sled historically gives some memory exploits a larger landing area before control reaches the useful instructions. The exact encoding and suitability depend on the architecture and exploit context.

There is no universal recommended NOP count. Available buffer space, control-flow layout, and maximum payload size determine whether any sled is useful. Large padding can break the artifact or exceed the allowed space. Payload size and final executable or source-file size are different measurements.

Growing a file to 100-200 MB does not establish that an antivirus will skip it. A size limit, timeout, parser failure, and a completed clean scan are distinct outcomes. File size alone cannot demonstrate safety or successful evasion.

## Encoding, Iterations, and Variable Names

**Key takeaway:** An encoder is not a guarantee of detection bypass.

Encoding transforms bytes and commonly introduces a decoder stub. Encryption uses a cryptographic design and key; a built-in decoder or decryptor does not make behavior invisible. Shikata Ga Nai is a well-known historical x86 encoder, not proof of present-day invisibility.

Repeated iterations may add decoder overhead and increase size or execution complexity. More iterations do not imply fewer detections. The supported limit and output size depend on the encoder and configured space, not a universal magic number.

--var-name changes an identifier such as buf in supported source output. It can change the text and hash without changing the eventual payload behavior. A firewall does not universally block a program because its variable is named buf.

## Downloads, PowerShell, and HID

**Key takeaway:** Serving a file, downloading it, and executing it are separate events.

A local HTTP server serves files to a client. It does not upload a file to Windows by itself. The Windows client must request the correct address, port, and filename; a download alone does not execute the file.

**Serve a dedicated directory containing only study.txt**

```bash
$ python3 -m http.server 8000 --bind 192.168.56.10
```

```text
Invoke-WebRequest -Uri 'http://192.168.56.10:8000/study.txt' -OutFile '.\study.txt'
```

*On the lab Windows VM: download a harmless text file*

The example uses Windows PowerShell on a compatible modern Windows VM; it is not an XP command. Match the URL port to the server. If a tutorial starts its server on one port and omits that port in the URL, it is addressing a different endpoint. Stop the server when done.

A microcontroller can emulate a Human Interface Device such as a keyboard. That describes how input reaches the host, not whether the resulting script or process is inspected. Removable-storage policies and HID installation policies cover different device categories. PowerShell content and resulting activity can still be inspected by AMSI, antivirus, and endpoint monitoring.

- Reference: [Microsoft: AMSI and script inspection](https://learn.microsoft.com/en-us/windows/win32/amsi/how-amsi-helps)

## Static Analysis, Dynamic Analysis, and Privacy

**Key takeaway:** A result describes one test under specific conditions.

#### Diagram: Static and dynamic analysis

An artifact can be examined statically without execution and dynamically by observing an executed path. A failed scan is different from non-detection.

Diagram description: An artifact can be examined statically without execution and dynamically by observing an executed path. A failed scan is different from non-detection.

| Method | Definition | Evidence |
| --- | --- | --- |
| Static | Inspect an artifact without executing it. | Hashes, strings, headers, imports, source, disassembly, rules. |
| Dynamic | Observe execution inside a controlled environment. | Process, memory, files, registry, network, and security events. |

A static non-detection says nothing conclusive about later behavioral detection. Record the file hash, tool and engine version, signature version, scan type, settings, time, and whether the scan completed. A Linux scanner is useful for its own engine; it does not reproduce every Windows Defender runtime sensor.

Standard VirusTotal uploads may be shared with security vendors and customers. Keep private study artifacts local unless you intend that sharing. Private Scanning is a separate service and does not provide the usual multi-antivirus verdicts. No scanner result guarantees future undetectability.

- Reference: [Callback execution: static reading](/notes/security/meterpreter/callback-execution/)

- Reference: [Loader: static reading](/notes/security/meterpreter/loader-analysis/)

## Additional Extended Reference

### Static analysis

Examine an artifact without running it.

- Source, imports, bytes, metadata, strings, and disassembly describe possible behavior, not a recorded execution.

### Dynamic analysis

Observe the artifact while it executes in a controlled environment.

- The exercised path depends on environment, inputs, timing, and permissions.

### Detection result

A verdict for a particular artifact, test, engine, and time.

- Not detected, not scanned, failed scan, and detected are different results.

## References and Source Attribution

- Author: [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/) (https://eng-asl.com/)
- Canonical article: https://eng-asl.com/notes/security/msfvenom/basics/
- Security section index: https://eng-asl.com/notes/security/
- Personal study examples use isolated virtual machines. Source-analysis observations are identified separately from runtime evidence.
- [MSFVenom options (Rapid7 source)](https://github.com/rapid7/metasploit-framework/blob/master/msfvenom)
- [Payload generator (Rapid7 source)](https://github.com/rapid7/metasploit-framework/blob/master/lib/msf/core/payload_generator.rb)
- [Encoded payloads and antivirus](https://docs.rapid7.com/metasploit/encoded-payloads-bypassing-anti-virus/)
- [VirusTotal Private Scanning](https://docs.virustotal.com/docs/private-scanning)
