# Metasploit Framework

> Metasploit Framework is an open-source, modular penetration-testing toolkit.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/metasploit/framework/
- **Markdown URL:** https://eng-asl.com/notes/security/metasploit/framework.md
- **Category:** Security / Metasploit
- **Published:** 2026-12-01
- **Updated:** 2026-12-06
- **Ports:** Module-specific ports
- **Daemon:** PostgreSQL (optional database)
- **Tags:** Security, Metasploit, PostgreSQL, Nmap, Enumeration, Meterpreter, Sessions

## 01. Fundamentals

### What is Metasploit?

Metasploit is a modular penetration-testing framework. Open its console with `msfconsole`, then choose modules by the tasks they perform. The table below introduces the module families.

### Module Types

| Module type | Purpose |
| --- | --- |
| Auxiliary | Perform supporting tasks such as service identification. |
| Exploit | Exercise a vulnerability. |
| Payload | Define the action performed on execution. |
| Post | Work within an existing session. |
| Encoder | Change how payload bytes are represented. |
| NOP | Generate no-operation instructions. |
| Evasion | Evaluate detection controls. |

### Directory Structure

Installation paths vary by distribution and installer.

| Path | Contents |
| --- | --- |
| /usr/share/metasploit-framework/modules/ | Built-in module directories. |
| /usr/share/metasploit-framework/data/wordlists/ | Framework-provided wordlists. |
| /usr/share/wordlists/ | Distribution-provided wordlists, if installed. |
| ~/.msf4/ | User settings and data. |

```text
/usr/share/metasploit-framework/
├── modules/
│   ├── auxiliary/
│   ├── exploits/
│   ├── payloads/
│   ├── encoders/
│   ├── post/
│   ├── nops/
│   └── evasion/
├── data/
│   └── wordlists/
├── plugins/
└── tools/
```

## 02. Environment Setup

### Database Initialization

Metasploit uses PostgreSQL to organize hosts, services and vulnerabilities. On Kali Linux, check the service first, initialize the database on first use, then verify the connection from the console.

**1. Check the database status**

```bash
$ sudo systemctl status postgresql
$ sudo msfdb status
```

**2. Manage the database**

| Command | Purpose |
| --- | --- |
| sudo systemctl start postgresql | Start a stopped service. |
| sudo systemctl enable --now postgresql | Start now and at boot. |
| sudo msfdb init | Set up the database on first use. |
| msfconsole | Launch the console as your regular user. |

**3. Verify the connection**

```text
msf6 > db_status
[*] Connected to msf. Connection type: postgresql.
```

If the console reports no connection, check the PostgreSQL service and the database connection settings. The `msfdb reinit` command resets the database and can delete existing records.

### What works without a database?

Many modules still run. To save discovered hosts, services and vulnerabilities across sessions, or to organize records into workspaces, connect the database.

### Workspace Management

A workspace is a named collection of database records. Use a separate workspace for each engagement to keep its hosts, services and findings together.

| Command | Purpose |
| --- | --- |
| workspace | List the workspaces. |
| workspace lab01 | Switch to lab01. |
| workspace -a lab01 | Create lab01 and make it active. |
| workspace -d lab01 | Delete lab01 and its associated records. |

**List available workspaces**

```text
msf6 > workspace
  default
* lab01
  lab02
```

The asterisk marks the active workspace. New records go into `lab01` in this example.

### Nmap Integration

Nmap results saved in the active workspace can be filtered and reused without repeating a scan.

**Import an existing Nmap XML report**

```text
msf6 > db_import scan.xml
```

For scans started inside the console, `db_nmap` saves supported results directly to the active workspace. Both methods populate the same records.

**Read the stored results**

| Command | Purpose |
| --- | --- |
| hosts | List discovered hosts. |
| services | List recorded ports and services. |
| services -p 445 | Show service records for port 445. |
| services -S http | Search service records for HTTP. |
| vulns | List recorded vulnerabilities. |

## 03. Working with Metasploit

### Essential Console Commands

These commands let you navigate the console, search for modules, configure their options and execute them.

| Command | Purpose |
| --- | --- |
| help / ? | List available commands. |
| banner | Display the Metasploit banner. |
| search type:auxiliary name:ssh | Find auxiliary modules by type and name. |
| use <module> | Select by path or by index in the current results. |
| info | Read details and references for the selected module. |
| show options / show advanced | Review standard and advanced settings. |
| show missing | List required options that are still unset. An empty list does not confirm that the configured target or port is correct. |
| show payloads | List compatible payloads where supported. |
| set OPTION VALUE / unset OPTION | Set or clear an option. |
| check | Run the module's check if supported. |
| run | Execute the selected module. |
| back | Leave the current module. |

### Common Module Options

Each module defines its own required and optional fields. Use `show options` to see which fields the selected module supports.

| Option | Description |
|---|---|
| `LHOST` | Local-side IP address. |
| `LPORT` | Local callback or listener port. |
| `RHOST` | IP address or hostname of a single remote host. |
| `RHOSTS` | Remote address, list, or range accepted by a scanner. |
| `RPORT` | Remote service port. |
| `PORTS` | Port list or range for a scanner. |
| `THREADS` | Number of scanning tasks that can run concurrently. |

## 04. Reconnaissance & Enumeration

### Port Scanning

Port scanning identifies open, closed and filtered ports. An open port indicates that a service is listening.

### TCP SYN Port Scanning

A SYN scan interprets the response to the initial SYN packet and ends an open-port attempt before completing the handshake.

A connect scan uses the operating system's connection function to complete the handshake. The following console example uses this method.

Metasploit's auxiliary SYN scanner uses the same half-open technique as Nmap. It reads the response to a SYN probe without completing the TCP three-way handshake.

**Check the local web service from msfconsole**

```text
msf6 > db_nmap -sT -p 80,443 127.0.0.1
msf6 > services 127.0.0.1
```

This example uses a TCP connect scan of two ports on the console machine. With the database connected, `services` displays its stored service records.

- Reference: [Nmap: the handshake and SYN scan results](/notes/security/footprinting/nmap/#part-tcp-scans)

### Service Enumeration

Auxiliary modules can also identify services running on open ports. A version scanner queries a service for its software version, banner or protocol details.

**Common Service Version Scanners**

| Protocol | Auxiliary module |
| --- | --- |
| SMB | `auxiliary/scanner/smb/smb_version` |
| SSH | `auxiliary/scanner/ssh/ssh_version` |
| FTP | `auxiliary/scanner/ftp/ftp_version` |
| SMTP | `auxiliary/scanner/smtp/smtp_version` |
| IMAP | `auxiliary/scanner/imap/imap_version` |
| POP3 | `auxiliary/scanner/pop3/pop3_version` |
| HTTP | `auxiliary/scanner/http/http_version` |

## 05. Exploit Selection

Choosing the right exploit requires more than matching a software version.

### Choosing the Exploit

Before selecting an exploit, verify:

- **Platform:** Windows, Linux, etc.
- **Architecture:** x86, x64, etc.
- **Service:** The targeted application or network service.
- **Version:** The exact software version.
- **Prerequisites:** Required access, permissions, and configuration.
- **Exploit Rank:** The expected reliability of the exploit.
- **Side Effects:** Potential crashes, service interruptions, or system instability.

### Version Matching and Validation

- Identify the exact product and version.
- Review the vulnerability advisory.
- Read the exploit documentation.
- Verify the required conditions.

> **A version match is not proof of vulnerability.**
> A matching version does not guarantee successful exploitation or session establishment.

## 06. Understanding Payloads

### Payload Functionality

Some payloads establish an interactive session. Others perform a single action and finish.

| Payload | Functionality |
| --- | --- |
| windows/meterpreter/reverse_tcp | Interactive Meterpreter session over a reverse TCP connection. |
| windows/exec | A predefined command in an x86 process. |
| windows/x64/exec | A predefined command in an x64 process. |
| windows/adduser | Account creation, subject to the permissions of the process. |

### Shell vs. Meterpreter

A traditional shell accepts commands from the operating system's command interpreter. Meterpreter has its own commands, protocol and extensions. Both operate within the permissions of the process hosting them.

### Staged Payloads

Staged and stageless describe how a payload is delivered.

A small first component, the stager, loads the stage. The stage contains the main functionality. This keeps the initial delivery small, but an interrupted second transfer can prevent the stage from loading.

Source to target, in two transfers: first the stager, then the stage.

### Stageless Payloads

The complete payload arrives in one unit. The first delivery is usually larger, and initialization needs no second transfer.

Source to target, in a single transfer containing the complete payload.

### Reading Payload Names

In many Metasploit names, a slash separates the stage and stager. A related stageless name often joins the function and transport with an underscore. Read the components from left to right.

Common naming patterns: staged, platform/stage/stager. Stageless, platform/function_transport.

| Component | What it identifies | Examples |
| --- | --- | --- |
| Platform | Operating system | Windows, Linux |
| Architecture | Processor family, when specified | x86, x64, ARM |
| Stage | Main functionality | Shell, Meterpreter |
| Stager | Component that loads the stage | Reverse TCP stager |
| Transport | Communication mechanism | TCP, HTTP, HTTPS |

### Payload Architecture (x86 vs. x64)

| Architecture | Description |
| --- | --- |
| x86 | 32-bit architecture. |
| x64 | 64-bit architecture. |

A 64-bit operating system may also support 32-bit processes. The operating system and the process can therefore have different architectures.

### Payload Privileges

A payload runs with the permissions of its user or process. Successful execution alone does not grant administrative privileges.

#### Diagram: Account creation under two privilege levels

Illustration URL: https://eng-asl.com/media/notes/security/metasploit/framework/process-privileges.svg

Diagram description: The same request to create a local account is denied to a standard user without account-management rights. An elevated administrator can create it if policy permits.

## 07. Handlers & Communication

### Handler vs. Listener

**Handler:** A Metasploit component responsible for establishing and managing communication with a payload running on a remote system.

**Listener:** A component that waits for incoming network connections on a specific port.

### Bind TCP vs. Reverse TCP

The main difference is which side initiates the connection.

#### Diagram: Bind shell and reverse shell connection direction

The attacker stays left in blue and the target stays right in gold; only the listener and connection direction change.

Illustration URL: https://eng-asl.com/media/notes/security/metasploit/framework/bind-vs-reverse-shell.webp

Diagram description: Side-by-side shell paths with the blue attacker fixed on the left and the gold target fixed on the right: bind connects attacker to target, while reverse connects target back to attacker.

**Inbound:** Traffic entering a host.

**Outbound:** Traffic leaving a host.

Connection direction matters because firewall rules may treat inbound and outbound connections differently. Once a TCP connection is established, communication is bidirectional.

## 08. Exploitation, Jobs & Sessions

### Exploitation, Jobs and Sessions

A module can run in the foreground or as a background job. A session is a separate interaction channel, such as a shell or Meterpreter.

### Foreground vs. Background Execution

| Console term | Meaning |
| --- | --- |
| exploit | Foreground execution. The console waits for the module to finish. |
| exploit -j | A background job. The console can accept other commands while the job runs. |
| Session | The framework has an established connection to a remote system. |

Job IDs and session IDs are independent. A job can be running even when the sessions list is empty.

### Jobs vs. Sessions

### Jobs and Sessions Management

| Command | Purpose |
| --- | --- |
| jobs | List framework background jobs. |
| sessions | List established sessions. |
| sessions -i 1 | Select session 1. Use an ID from the session list. |
| background | Return from Meterpreter to msfconsole while keeping the session open. |

### Exploit Completed but No Session

A completion message does not prove that payload execution or session creation succeeded.

Read the saved Wireshark capture in timestamp order alongside the console output. Record the last exchange the capture actually shows. If the transcript ends without a session, record that outcome as unconfirmed access.

A local Kali firewall can affect the traffic you see. A matching firewall log entry is evidence of a block. Silence in the capture alone does not identify the cause.

## 09. Meterpreter

### What is Meterpreter?

Meterpreter is a payload that provides an advanced, interactive environment for working with a target system, rather than being limited to a traditional command shell.

It is part of the Metasploit Framework and supports additional capabilities through extensions.

**Meterpreter is not an exploit itself, and obtaining a Meterpreter session does not necessarily mean obtaining Administrator or SYSTEM privileges.**

### Understanding Command Context

Always check your current prompt before executing a command.

| Prompt | Context | Purpose |
| --- | --- | --- |
| kali@kali:~$ | Local Terminal | Local operating-system commands. |
| msf6 > | Metasploit Console | Modules, payloads, handlers, jobs and sessions. |
| meterpreter > | Meterpreter | Meterpreter commands. |
| C:\Windows\System32> | Remote Shell | Native Windows commands. |

### Meterpreter Session Management

A session is an established communication channel. Metasploit assigns each session a unique ID, allowing multiple sessions to be managed independently.

| Command | Context | Description |
| --- | --- | --- |
| sessions | Metasploit | List existing sessions. |
| sessions -l | Metasploit | Explicitly list sessions. |
| sessions -i 1 | Metasploit | Interact with session 1. |
| background | Meterpreter | Return to Metasploit without terminating the session. |
| sessions -u 1 | Metasploit | Attempt to upgrade shell session 1 to Meterpreter. |
| sessions -k 1 | Metasploit | Terminate session 1. |
| exit | Meterpreter | Terminate the current session. |

Session IDs are assigned dynamically. Replace `1` with the actual session ID.

**Backgrounding vs. Terminating:** Backgrounding keeps the session open while allowing you to continue working in Metasploit.

**Session Upgrade vs. Privilege Escalation:** Upgrading a session provides a more capable interaction environment, not necessarily higher privileges.

### Basic Meterpreter Commands

| Category | Command | Description |
| --- | --- | --- |
| General | help | Display available commands. |
| System | sysinfo | Display system information. |
| System | getuid | Display the current security identity. |
| Process | getpid | Display the current process ID. |
| Process | ps | List running processes. |
| Filesystem | pwd | Display the current directory. |
| Filesystem | ls | List directory contents. |
| Filesystem | cd | Change the current directory. |
| Network | ipconfig | Display network interfaces. |
| Shell | shell | Open the operating system's command shell. |

Command availability depends on the operating system, Meterpreter implementation, and loaded extensions.

## 10. Post-Exploitation

### External Modules

An external module extends the framework with functionality outside its built-in library. It might be a module your team maintains or one published by a third party.

### Source Review and Framework Compatibility

External modules run with the privileges of the console user. Before trusting one, review its source, confirm who maintains it and check which framework versions it supports.

- Reference: [How to interpret a SearchSploit result](/notes/security/vulnerability-management/understanding-cve/#part-research-sources)

### Post-Exploitation with Metasploit

- Reference: [Post-Exploitation with Metasploit](/notes/security/post-exploitation/metasploit/)

## 11. Related Study Notes

### Continue studying

- Reference: [MSFVenom](/notes/security/msfvenom/basics/)

- Reference: [Callback Execution](/notes/security/meterpreter/callback-execution/)

- Reference: [Loader Concepts](/notes/security/meterpreter/loader-analysis/)

- Reference: [Pivoting & Lateral Movement](/notes/security/post-exploitation/pivoting-lateral-movement/)

- Reference: [SearchSploit](/notes/security/vulnerability-management/understanding-cve/#part-research-sources)

## Additional Extended Reference

### SMB

Dialect, operating system and domain.

- An SMB response may identify supported dialects and disclose an OS or domain. Compare the reported dialects with your approved protocol versions.

### SSH

Protocol version and cryptography.

- The identification string gives the SSH version. Key exchange and authentication negotiation can separately reveal algorithms and methods such as public key or password.

### FTP

Anonymous access and TLS.

- A greeting may identify the server. Anonymous login and TLS support require separate checks. Use their results to assess file exposure and cleartext transfers.

### SMTP

Authentication and STARTTLS.

- Advertised SMTP capabilities can include STARTTLS and authentication mechanisms such as LOGIN or PLAIN. A banner alone cannot confirm whether TLS is required.

### IMAP

Mailbox capabilities and authentication.

- Capability responses can describe mailbox features, TLS and authentication mechanisms, including OAuth. These settings help assess how mailbox access is protected.

### POP3

Authentication and transport security.

- Server responses can report authentication methods such as USER/PASS or APOP. Check TLS separately when assessing protection for credentials and retrieved mail.

### HTTP

Server headers and methods.

- Headers may name Apache or Nginx. Advertised methods can include GET, POST, PUT or DELETE. Whether a user can perform a particular action depends on access controls.

### Module types

A module packages one kind of task in the framework.

- Use `search type:auxiliary` to narrow the catalog to supporting modules such as version scanners.
- Encoders change how bytes are represented. Encoding is not encryption and does not guarantee detection bypass.
- Post modules need an established session.

### Database initialization

`msfdb init` creates the PostgreSQL user, database schema and connection configuration.

- On the Kali package, check the PostgreSQL service and `sudo msfdb status`. Start the service if it is stopped and initialize only if the database has never been configured.
- `sudo systemctl enable postgresql` schedules the service for startup at boot. The `--now` flag starts it immediately as well.
- If `db_status` shows no connection, inspect the running service and the connection configuration for your console user.

**Security Note:** `msfdb reinit` can remove existing database records. Back up records you need before resetting the database.

### LHOST

The local-side address used by modules that expose this field.

- For a callback, the remote system needs a route to the address. A loopback address is local to its own host.

### LPORT

The local-side port a module uses for a listener or callback, where applicable.

- Review the option description with `show options`. A local listener can fail to bind if the port is already in use.

### RHOST

The remote host when the module exposes a singular host field.

- Check `show options` to see whether the module declares `RHOST` or `RHOSTS`.

### RHOSTS

The remote target or set of targets accepted by the selected module.

- Depending on the module, this field can represent one address, several addresses or a range.

### RPORT

The port on the remote host where the module expects a service.

- A service can use a different port from its registered default.

### PORTS

The set of ports probed by a port scanner.

- A port list contains individual numbers. A range includes the ports between its two endpoints.

### THREADS

The number of scanner jobs the module can handle concurrently.

- Higher concurrency can increase traffic and load. Use the module default when checking behavior on one lab host.

## References and Source Attribution

- Author: [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/) (https://eng-asl.com/)
- Canonical article: https://eng-asl.com/notes/security/metasploit/framework/
- Security section index: https://eng-asl.com/notes/security/
- [Kali Linux Metasploit setup](https://www.kali.org/docs/tools/starting-metasploit-framework-in-kali/): PostgreSQL and msfdb commands for the Kali package.
- [Metasploit database support](https://docs.metasploit.com/docs/using-metasploit/intermediate/metasploit-database-support.html): Database setup, connection checks, and reset behavior.
- [Metasploit console and modules](https://docs.metasploit.com/docs/using-metasploit/basics/using-metasploit.html): Module search, selection, and options.
- [Managing sessions](https://docs.metasploit.com/docs/using-metasploit/basics/managing-sessions.html): Session listing, interaction and lifecycle commands.
- [Metasploit payload types](https://docs.metasploit.com/api/Msf/Payload/Type.html): Framework definitions for singles, stages, and stagers.
- [Nmap TCP SYN scan](https://nmap.org/book/synscan.html): TCP response patterns and port states.
