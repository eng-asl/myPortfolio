# MSFVenom: Payloads, Formats & Encoding

> Payload generation, output formats, byte constraints, encoding and how to interpret analysis results.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/msfvenom/basics/
- **Markdown URL:** https://eng-asl.com/notes/security/msfvenom/basics.md
- **Category:** Security / MSFVenom
- **Published:** 2026-12-02
- **Updated:** 2026-12-06
- **Ports:** Not applicable
- **Daemon:** Metasploit Framework
- **Tags:** Security, MSFVenom, Metasploit, Encoding

## 01. Fundamentals

### What is MSFVenom?

MSFVenom is a command-line tool within the Metasploit Framework used to generate, encode, and format payloads for different platforms and architectures.

It combines payload generation and encoding into a single tool.

### MSFVenom vs. Metasploit

| Tool | Purpose |
| --- | --- |
| Metasploit | A complete penetration-testing framework. |
| MSFVenom | A standalone payload generation and formatting tool within the framework. |

## 02. Working with MSFVenom

### Essential Commands

| Command | Description |
| --- | --- |
| msfvenom --help | Display available options. |
| msfvenom --list payloads | List available payloads. |
| msfvenom --list formats | List supported output formats. |
| msfvenom --list archs | List supported architectures. |
| msfvenom --list encoders | List available encoders. |

### Common Options

| Option | Purpose |
| --- | --- |
| -p | Select the payload. |
| -a | Specify the architecture. |
| --platform | Specify the platform. |
| -f | Specify the output format. |
| -o | Specify the output file. |
| -e | Select an encoder. |
| -b | Specify bad characters. |
| -i | Specify encoder iterations. |
| -n | Specify NOP sled length. |
| --pad-nops | Interpret the NOP length as the total payload size. |
| -s | Specify maximum payload space. |
| --encoder-space | Specify maximum encoded payload space. |
| -v | Specify a variable name in supported source formats. |
| -c | Include additional Win32 shellcode. |

## 03. Payload Generation & Output Formats

Payload generation involves three separate concepts:

- Payload: What functionality the code provides.
- Architecture and Platform: Where the code is intended to run.
- Output Format: How the generated code is packaged or represented.

### Output Formats

| Format | Description |
| --- | --- |
| exe | Windows executable container. |
| elf | Linux executable container. |
| macho | macOS Mach-O container. |
| raw | Raw payload bytes. |
| python | Payload bytes represented as Python source code. |

Payload size is not necessarily the same as output file size.

A source-code representation containing payload bytes is not necessarily a complete executable program.

### Basic Generation Example

A non-network message-box example for an isolated Windows VM:

**MSFVenom options**

```bash
$ msfvenom -p windows/messagebox --list-options
$ msfvenom -p windows/messagebox TEXT=Study TITLE=Demo -f exe -o study-message.exe
```

Compare the generated payload size with the final executable file size.

## 04. Bad Characters

### What are Bad Characters?

Bad characters are bytes that may terminate, truncate, or modify input before it reaches its intended destination.

| Character | Meaning | Potential Issue |
| --- | --- | --- |
| \x00 | Null Byte | May terminate a C string. |
| \x0A | Line Feed | May terminate a line or protocol record. |
| \x0D | Carriage Return | May affect text-based input. |
| \xFF | Byte value 255 | Depends on the application. |

### Why Do Bad Characters Matter?

Consider an application that processes input as a null-terminated string.

```text
Original bytes:  A B C \x00 D E F
Processed input: A B C
```

#### Diagram: Null-terminated input

Illustration URL: https://eng-asl.com/media/notes/security/msfvenom/basics/null-byte.png

Diagram description: The string A B C stops at the null byte. D E F remain outside the processed string.

The application stops reading when it encounters the null byte. The remaining data is not processed as part of that string.

The problem is not that the byte is inherently invalid. The problem is how the receiving application interprets it.

Bad characters depend on the application, protocol, and input-processing mechanism.

Bad characters are input constraints, not an antivirus blacklist.

**Bad characters are determined by how the receiving application processes the payload, not by the payload itself.**

### Where do these bytes go?

Suppose a C program receives the following example payload as data:

```text
char payload[] = "ABC\x00" "DEF";
```

Adjacent string literals form one array. This example contains seven data bytes: A, B, C, a null byte, D, E and F. C adds a terminating null byte at the end, so the array occupies eight bytes.

```text
strlen(payload);  // 3
sizeof(payload) - 1;  // 7 data bytes
```

strlen stops at the first null byte and reports three bytes. A binary-data routine supplied with the seven-byte length can process all seven data bytes, including the embedded null.

The receiving program determines whether it treats the bytes as a null-terminated string or as binary data with an explicit length.

## 05. Encoding

### What is Encoding?

Encoding transforms payload bytes into another representation while preserving their intended functionality through a compatible decoding mechanism.

### Why Do We Use Encoding?

The primary benefit of encoding is representing data in a form that is compatible with a particular processing environment.

For example, a text-based communication system may not support arbitrary binary data. Encoding allows that data to be represented using supported characters.

A simple Base64 example:

```text
Original data:  Hello
Encoded data:   SGVsbG8=
Decoded data:   Hello
```

The representation changes, but the original information remains recoverable.

In MSFVenom, encoders can address byte-level restrictions while retaining the intended payload functionality.

### Encoding vs. Encryption

| Feature | Encoding | Encryption |
| --- | --- | --- |
| Main purpose | Data representation and compatibility. | Data confidentiality. |
| Secret key required | Generally no. | Yes. |
| Reversing the process | Decoding. | Decryption. |
| Common examples | Base64, hexadecimal. | AES, ChaCha20. |

Encoding is not intended to protect information from unauthorized access.

Encryption protects the confidentiality of data, but does not inherently make executable behavior invisible to security tools.

### Shikata Ga Nai

Shikata Ga Nai is a well-known historical x86 polymorphic encoder available in Metasploit.

Polymorphic encoding can produce different byte representations while preserving the underlying functionality.

### Encoder Iterations

Iterations represent the number of times an encoding process is applied.

Additional iterations may increase payload size, decoder overhead, and execution complexity.

More iterations do not necessarily provide a meaningful advantage.

Encoding is not a guarantee of antivirus bypass.

## 06. NOP Sleds & Payload Size

### What is a NOP?

NOP stands for No Operation. It is a processor instruction that performs no meaningful operation before execution continues to the next instruction.

Receiving and reading a payload as data is different from executing it as machine instructions.

### What is a NOP Sled?

A NOP sled is a sequence of NOP instructions historically used in certain memory exploitation techniques to provide a larger execution landing area.

### Why Do We Use NOP Sleds?

#### Diagram: Conceptual NOP instruction layout

Illustration URL: https://eng-asl.com/media/notes/security/msfvenom/basics/nop-sled.png

Diagram description: Without padding, execution starts at the useful instructions. With a NOP sled, several entry positions lead toward the useful instructions.

In certain buffer overflow scenarios, the execution starting address may not precisely match the beginning of the payload. A NOP sled provides a larger execution landing area, reducing sensitivity to this uncertainty.

**The NOP sled does not trigger execution; it makes the execution starting point more tolerant of small address errors.**

The purpose is to improve tolerance to uncertainty in instruction location, not to add functionality to the payload.

NOP sleds are context-dependent and are not required for every payload or executable.

### Size Considerations

There are three different size measurements:

| Measurement | Description |
| --- | --- |
| Payload Size | Size of the payload bytes. |
| Encoded Payload Size | Size after encoding and associated decoding overhead. |
| Output File Size | Total size of the generated file, including its container. |

There is no universally recommended NOP count or padding size. Excessive padding consumes memory and may exceed the available space.

File size alone does not establish whether an artifact will be detected.

## 07. Variable Names

**Note:** Changing the payload variable name is mainly useful when integrating generated output into existing source code. It avoids naming conflicts and improves readability. It does not change the payload bytes or their functionality.

The --var-name option changes the variable identifier used in supported source-code output formats.

For example:

```text
buf = b"Hello"
```

```text
data = b"Hello"
```

Both variables contain exactly the same bytes.

### Why Do We Change Variable Names?

Custom variable names are useful when integrating generated source code into an existing program.

They can improve readability, follow naming conventions, and avoid conflicts with existing variables.

### What Actually Changes?

| Property | Affected? |
| --- | --- |
| Variable identifier | Yes |
| Source-code text | Yes |
| Source-file hash | Generally yes |
| Stored payload bytes | No |
| Intended functionality | No, assuming references are updated correctly. |
| Execution privileges | No |

A source file's hash can change even when its underlying functionality remains identical.

Changing a variable name changes the source representation, not the payload itself.

## 08. File Transfer & Execution Concepts

### Serving vs. Downloading vs. Executing

| Operation | Description |
| --- | --- |
| Serving | Making a file available through a server. |
| Downloading | Transferring the file to a client. |
| Executing | Running the file on the operating system. |

These are three separate operations. Downloading a file does not automatically execute it.

### Human Interface Devices (HID)

A Human Interface Device is a device that provides input to a computer, such as a keyboard or mouse.

A microcontroller can emulate a keyboard, but the resulting application and script activity remain subject to operating-system security controls and endpoint monitoring.

## 09. Static & Dynamic Analysis

### Static Analysis vs. Dynamic Analysis

| Feature | Static Analysis | Dynamic Analysis |
| --- | --- | --- |
| Execution required | No | Yes |
| Objective | Understand possible behavior. | Observe actual behavior. |
| Evidence | Strings, hashes, headers, imports and disassembly. | Processes, memory, files, registry and network activity. |

### Understanding Detection Results

| Result | Meaning |
| --- | --- |
| Detected | The security engine flagged the artifact. |
| Not Detected | No detection was reported during that test. |
| Not Scanned | The artifact was not examined. |
| Scan Failed | The scan did not complete successfully. |

A static non-detection does not guarantee that the artifact will remain undetected during execution.

### VirusTotal & Privacy

Standard VirusTotal submissions may be shared with security vendors and customers. Private or confidential study artifacts should remain local unless that sharing is intended.

## 10. Related Articles

- Reference: [Metasploit Framework](/notes/security/metasploit/framework/)

- Reference: [Callback Execution](/notes/security/meterpreter/callback-execution/)

- Reference: [Loader Analysis](/notes/security/meterpreter/loader-analysis/)

## References and Source Attribution

- Author: [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/) (https://eng-asl.com/)
- Canonical article: https://eng-asl.com/notes/security/msfvenom/basics/
- Security section index: https://eng-asl.com/notes/security/
- [MSFVenom source and option definitions](https://github.com/rapid7/metasploit-framework/blob/master/msfvenom)
- [VirusTotal private scanning](https://docs.virustotal.com/docs/private-scanning)
