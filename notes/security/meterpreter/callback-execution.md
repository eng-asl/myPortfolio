# Callback Execution: A Static Study

> Distinguish a Windows function callback from a network callback and read the supplied project as evidence, not as a promise of invisibility.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/meterpreter/callback-execution/
- **Markdown URL:** https://eng-asl.com/notes/security/meterpreter/callback-execution.md
- **Category:** Security / Meterpreter
- **Published:** 2026-12-02
- **Updated:** 2026-12-02
- **Ports:** Lab-specific
- **Daemon:** Metasploit Framework
- **Tags:** Security, Meterpreter, Metasploit, Study

## Two Meanings of Callback

**Key takeaway:** A function callback and a reverse network connection are different mechanisms.

#### Diagram: A function callback is an API contract

An application registers a callback with an API. The API invokes that function for an event. This function call does not imply any network connection.

Diagram description: An application registers a callback with an API. The API invokes that function for an event. This function call does not imply any network connection.

| Term | Meaning | Question to ask |
| --- | --- | --- |
| Function callback | A function address supplied to an API for later invocation. | Which API calls which function, with which signature? |
| Network callback | A connection initiated back to a listener. | Which process connects to which endpoint? |

A program can use a function callback without any network connection. A callback name alone does not identify a reverse shell, Meterpreter, or malicious behavior.

## What the Supplied Source Shows

**Key takeaway:** These are static source observations, not a binary execution report.

The supplied Callback.cpp contains payload transformation, memory-permission changes, and multiple callback-oriented execution paths. Enumeration APIs, timer-related behavior, and a verifier-related path appear in the text. Source comments also describe timing checks.

A comment claims no RWX, yet the decryption routine visibly requests PAGE_EXECUTE_READWRITE through VirtualProtect before restoring protection. This contradicts an absolute no-RWX interpretation of that comment. It does not prove which path a separately built executable actually takes.

- Separate declarations, comments, call sites, return values, and verified runtime events.
- A callback signature must match the API contract; a cast alone does not prove compatibility or correctness.
- API success or a printed success message does not establish that the intended payload completed.
- Encoded bytes can become readable in memory after transformation; file-only observations are incomplete.

## Read the Control Flow

**Key takeaway:** Follow data, permissions, and invocation as separate evidence trails.

- **Identify input:** Locate the embedded data and how its size is derived.
- **Describe transformation:** Explain the transformation conceptually and note when data changes.
- **Track permissions:** Record the requested memory protections and restoration paths.
- **Identify invocation:** Distinguish registering a callback from evidence that it ran.

This note records a static reading only. No source was compiled, no embedded bytes were executed, and no detection-bypass claim was tested.

- Reference: [Network callbacks and handlers](/notes/security/meterpreter/callbacks-handlers/)

- Reference: [Static versus dynamic analysis](/notes/security/msfvenom/basics/#part-analysis)

## References and Source Attribution

- Author: [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/) (https://eng-asl.com/)
- Canonical article: https://eng-asl.com/notes/security/meterpreter/callback-execution/
- Security section index: https://eng-asl.com/notes/security/
- Personal study examples use isolated virtual machines. Source-analysis observations are identified separately from runtime evidence.
- [Metasploit documentation](https://docs.metasploit.com/)
