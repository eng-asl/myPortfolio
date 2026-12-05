# Meterpreter Basics

> Sessions, command context, architecture, extensions, and the privileges you actually have.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/meterpreter/basics/
- **Markdown URL:** https://eng-asl.com/notes/security/meterpreter/basics.md
- **Category:** Security / Metasploit & Meterpreter
- **Published:** 2026-12-02
- **Updated:** 2026-12-02
- **Ports:** Lab-specific
- **Daemon:** Metasploit Framework
- **Tags:** Security, Meterpreter, Metasploit, Study

## What a Meterpreter Session Represents

**Key takeaway:** A session is an established control channel; a job is work running in the framework.

#### Diagram: Console, session, and operating-system shell

A blue console selects a gold Meterpreter session, which can enter a green operating-system shell. Jobs and sessions represent different states.

Diagram description: A blue console selects a gold Meterpreter session, which can enter a green operating-system shell. Jobs and sessions represent different states.

| Context | Where commands run | Evidence |
| --- | --- | --- |
| Kali terminal | Local operating system | Local processes and files |
| msfconsole | Metasploit framework | Selected modules, jobs, and session list |
| Meterpreter | An established session on the lab VM | Session identity and supported commands |
| Windows shell | The current Windows process context | Windows commands with inherited rights |

A Meterpreter channel uses its own protocol and features. A plain command shell exchanges command input and output. Netcat is not a Meterpreter protocol handler.

## What is a handler?

A handler is the framework component that manages the connection used by a payload. With a reverse connection, the remote process initiates contact with the handler.

#### Diagram: Bind and reverse TCP: fixed hosts and explicit directions

The blue tester stays left and the gold target stays right. Bind starts tester to target; reverse starts target to tester. Inbound and outbound labels are relative to each host.

Diagram description: The blue tester stays left and the gold target stays right. Bind starts tester to target; reverse starts target to tester. Inbound and outbound labels are relative to each host.

| What the console reports | What it means |
| --- | --- |
| Handler listening | The framework is waiting for a connection. |
| Session opened | The framework established a channel and assigned it a session ID. |
| Session backgrounded | The operator returned to the framework prompt. The session can remain open. |

A handler job and a session have separate lifetimes. A listening job alone is insufficient evidence of an established session.

## List, Enter, Inspect, and Background

**Key takeaway:** Check which prompt you are using before entering a command.

**Find and enter an existing session**

```text
$ sessions
$ sessions -i 1
```

```text
help
sysinfo
getuid
shell
background
```

*Inside an existing Meterpreter session*

- Use the actual Session ID from your session list; 1 is only an example.
- sysinfo describes the system; getuid reports the security context of the session. Neither command grants privileges.
- shell enters the operating-system command shell. Use its exit command to return when supported; background at the Meterpreter prompt returns to msfconsole without terminating the session.
- Backgrounding is different from ending the session. Confirm the session list after either action.

## Architecture and Payload Compatibility

**Key takeaway:** Match the execution process, payload, transport, and handler.

An x64 operating system can host some x86 processes, but this does not make every x86 or x64 payload interchangeable. Confirm both the OS and process architecture and the selected payload requirements. Legacy XP examples often use x86; verify the actual VM.

| Term | Meaning |
| --- | --- |
| Staged | A small stager establishes the path and retrieves a stage. |
| Stageless | The payload arrives as one delivery unit. |
| Command shell | OS command stream; use a compatible shell receiver. |
| Meterpreter | Structured session protocol; use a matching Metasploit handler. |

## Extensions and Privilege Context

**Key takeaway:** An extension adds capabilities to a session; it does not create authority.

Load a supported extension inside Meterpreter, then inspect its help. Kiwi is based on Mimikatz and concerns credential material; Stdapi supplies ordinary system interaction. Espia is a legacy screen-capture extension; modern Meterpreter commonly supplies screenshot through Stdapi.

- Privilege escalation means obtaining higher rights. Creating a user with existing administrative rights is not, by itself, privilege escalation.
- SAM concerns local accounts and password hashes. Active Directory domain account storage is a different topic involving NTDS.dit on a domain controller.
- A successful API call, loaded extension, or open session does not prove that every operation is permitted.

- Reference: [Post-Exploitation with Metasploit](/notes/security/post-exploitation/metasploit/)

- Reference: [Pivoting & Lateral Movement](/notes/security/post-exploitation/pivoting-lateral-movement/)

## References and Source Attribution

- Author: [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/) (https://eng-asl.com/)
- Canonical article: https://eng-asl.com/notes/security/meterpreter/basics/
- Security section index: https://eng-asl.com/notes/security/
- Personal study examples use isolated virtual machines. Source-analysis observations are identified separately from runtime evidence.
- [Metasploit documentation](https://docs.metasploit.com/)
