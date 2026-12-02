# Metasploit Framework Quick Reference

> A quick reference for msfconsole, workspaces, enumeration, jobs, sessions, shell direction, Meterpreter extensions, and failed-session diagnosis in authorized labs.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/metasploit/framework/
- **Markdown URL:** https://eng-asl.com/notes/security/metasploit/framework.md
- **Category:** Security / Metasploit
- **Published:** 2026-12-01
- **Updated:** 2026-12-02
- **Ports:** Module-specific ports
- **Daemon:** PostgreSQL (optional database)
- **Tags:** Security, Metasploit, PostgreSQL, Nmap, Enumeration, Meterpreter, Sessions

## Metasploit Fundamentals

**Key takeaway:** Start in `msfconsole` and choose a module by the job it performs.

Metasploit Framework is an open-source, modular penetration-testing toolkit. Its primary interface is `msfconsole`.

> **Authorized labs and CTFs only**
> `192.168.56.101` and `192.168.56.0/24` are isolated practice-network examples. Use only targets within your assigned lab scope.

#### Diagram: Metasploit study and lab workflow

Organize findings, discover services, select and validate a module, execute it in scope, then document the result.

Illustration URL: https://eng-asl.com/media/notes/security/metasploit/framework/metasploit-workflow.webp

Diagram description: Metasploit workflow from database and workspace setup through discovery, module selection, configuration, checking, execution, and documentation.

| Module type | Purpose |
| --- | --- |
| Auxiliary | Scan, enumerate, or perform other supporting tests. |
| Payload | Perform an action when executed. |
| Encoder | Transform payload bytes to meet byte constraints. |
| Exploit | Exercise a vulnerability. |
| Post | Work through an existing session. |
| Evasion | Test security detection controls. |
| NOP | Generate no-operation instructions. |

## Follow the Topic You Are Studying

**Key takeaway:** Use the dedicated notes for session basics, receivers, generation options, and source-analysis concepts.

Keep framework navigation here and open the detailed subject when you need it.

- Reference: [Meterpreter Basics](/notes/security/meterpreter/basics/)

- Reference: [Callbacks & Handlers](/notes/security/meterpreter/callbacks-handlers/)

- Reference: [MSFVenom Basics](/notes/security/msfvenom/basics/)

- Reference: [Callback Execution](/notes/security/meterpreter/callback-execution/)

- Reference: [Loader Concepts](/notes/security/meterpreter/loader-analysis/)

- Reference: [Session routing in Pivoting](/notes/security/post-exploitation/pivoting-lateral-movement/#part-session-routing)

## Private Modules and Historical Examples

**Key takeaway:** Load trusted modules with the expected directory structure; verify the exact target environment.

A module from an external source runs with your console user's access. Read it before loading it.

**Load a reviewed local module directory**

```text
$ loadpath /home/kali/study/modules
$ reload_all
```

The directory should contain module-type subdirectories such as exploits or auxiliary with the required categories beneath them. Loading an arbitrary exploit file does not turn it into a valid Framework module or prove it is a zero-day.

> **Aurora is a historical compatibility example**
> exploit/windows/browser/ms10_002_aurora belongs to an old Internet Explorer vulnerability context. A Windows XP course demonstration is not a claim that a clicked link creates a session on current Windows or browser versions. Check the module's targets, service packs, browser version, and prerequisites.

- Reference: [Rapid7: private modules](https://docs.metasploit.com/docs/using-metasploit/intermediate/running-private-modules.html)

- Reference: [SearchSploit and Metasploit search](/notes/security/vulnerability-management/understanding-cve/#part-research-sources)

## Database Initialization

**Key takeaway:** Initialize PostgreSQL storage on first use and check the connection with `db_status` in each lab session.

Metasploit can store hosts, services, and vulnerability records in PostgreSQL. Many standalone modules can run without a database.

**Check database status on Kali**

```bash
$ sudo systemctl status postgresql
$ sudo msfdb status
```

| Command | When to use it |
| --- | --- |
| sudo systemctl start postgresql | Start a stopped service. |
| sudo systemctl enable --now postgresql | Start now and at boot. |
| sudo msfdb init | Set up the database on first use. |
| msfconsole | Launch the console as your regular user. |

**Confirm the PostgreSQL connection**

```text
msf6 > db_status
```

*Look for an active PostgreSQL connection.*

## Workspace Management

**Key takeaway:** Confirm the active workspace before importing records or running a database-backed scan.

A workspace groups database findings by lab or engagement.

**Create, select, and list workspaces**

```text
msf6 > workspace -a lab01
msf6 > workspace lab01
msf6 > workspace
```

## Nmap Integration

**Key takeaway:** Use `db_nmap` or `db_import` to put Nmap findings in the active workspace.

`db_nmap` accepts Nmap flags and imports supported results for later queries.

**Scan the lab host and query saved results**

```text
msf6 > db_nmap -sV 192.168.56.101
msf6 > hosts
msf6 > services
```

| Command | Purpose |
| --- | --- |
| services -p 445 | Filter service records by port. |
| services -S http | Search stored service records. |
| vulns | List recorded vulnerabilities, if any. |
| db_import scan.xml | Import an existing Nmap XML report. |

## Essential Console Commands

**Key takeaway:** Read `info`, confirm the target and defaults in `show options`, and check required fields with `show missing`.

Use `search -h` to check supported filters and record the full module path in your notes because result indices can change.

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

## Common Module Options

**Key takeaway:** Use the exact option names shown by the selected module.

Each module exposes its own set of required and optional fields.

| Setting | Description |
|---|---|
| `LHOST` | Local or callback address. |
| `LPORT` | Local callback or listener port. |
| `RHOST` | Remote host for modules that expose it. |
| `RHOSTS` | Remote address, list, or range accepted by a scanner. |
| `RPORT` | Remote service port. |
| `PORTS` | Port list or range for a scanner. |
| `THREADS` | Scanner concurrency. |

## Staged and Stageless Payloads

**Key takeaway:** A staged payload uses a stager and a stage, while a stageless payload arrives in one piece.

Staged and stageless describe how Metasploit packages the payload.

| Type | Delivery |
| --- | --- |
| Staged | A small stager loads a larger stage. |
| Stageless | A single unit contains the payload. |

## Kali Linux Directory Structure

**Key takeaway:** Look under `/usr/share/metasploit-framework/` for the Kali system package and `~/.msf4/` for user data.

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

## TCP SYN Port Scanning

**Key takeaway:** A SYN scan infers a TCP port's state from its response to an initial connection request.

Nmap and Metasploit both support half-open SYN probes. Raw-packet scans commonly need elevated privileges.

**Nmap SYN scan of selected lab ports**

```bash
$ sudo nmap -sS -p 21,22,25,80,445 192.168.56.101
```

**Metasploit SYN scan of the same lab ports**

```text
msf6 > use auxiliary/scanner/portscan/syn
msf6 auxiliary(scanner/portscan/syn) > set RHOSTS 192.168.56.101
msf6 auxiliary(scanner/portscan/syn) > set PORTS 21,22,25,80,445
msf6 auxiliary(scanner/portscan/syn) > show missing
msf6 auxiliary(scanner/portscan/syn) > run
```

## Service Enumeration

**Key takeaway:** Record scanner output as a service observation and verify vulnerability claims separately.

A version scanner can report the service banner or protocol details. SMB may also report a dialect, operating system, or domain.

**Identify SMB on the lab host**

```text
msf6 > use auxiliary/scanner/smb/smb_version
msf6 auxiliary(scanner/smb/smb_version) > set RHOSTS 192.168.56.101
msf6 auxiliary(scanner/smb/smb_version) > show options
msf6 auxiliary(scanner/smb/smb_version) > show missing
msf6 auxiliary(scanner/smb/smb_version) > run
msf6 auxiliary(scanner/smb/smb_version) > back
```

| Protocol | Version scanner |
| --- | --- |
| SMB | `auxiliary/scanner/smb/smb_version` |
| SSH | `auxiliary/scanner/ssh/ssh_version` |
| FTP | `auxiliary/scanner/ftp/ftp_version` |
| SMTP | `auxiliary/scanner/smtp/smtp_version` |
| IMAP | `auxiliary/scanner/imap/imap_version` |
| POP3 | `auxiliary/scanner/pop3/pop3_version` |
| HTTP | `auxiliary/scanner/http/http_version` |

## Quick Recall

**Key takeaway:** Review the workspace, selected scanner, and target options before `run`.

Database-backed discovery and scanner selection in console order.

```text
db_status → workspace → db_nmap → hosts/services
→ search → use → info → show options → set → show missing → run
```

## Exploitation Jobs and Sessions

**Key takeaway:** A background exploit is a job; only a completed connection appears in the sessions list.

Separate framework execution state from target access when reading console output.

> **SMB checkpoint**
> TCP 445 usually carries SMB directly, while TCP 139 carries SMB through the NetBIOS Session Service. An open port proves service reachability, not vulnerability.

| Command | Console behavior |
| --- | --- |
| `exploit` | Runs the selected module in the foreground. |
| `exploit -j` | Starts the selected module as a background job and returns the console prompt. |

**Inspect and enter a Meterpreter session**

```text
msf6 > sessions
msf6 > sessions -i 1
meterpreter > sysinfo
meterpreter > shell
meterpreter > ?
```

*These commands require an established session for the session-specific steps.*

## Bind and Reverse Shells

**Key takeaway:** The shell type decides which side listens and which side initiates the TCP connection.

Connection direction changes the routing, firewall, and NAT conditions that must be satisfied.

#### Diagram: Bind shell and reverse shell connection direction

The attacker stays left in blue and the target stays right in gold; only the listener and connection direction change.

Illustration URL: https://eng-asl.com/media/notes/security/metasploit/framework/bind-vs-reverse-shell.webp

Diagram description: Side-by-side shell paths with the blue attacker fixed on the left and the gold target fixed on the right: bind connects attacker to target, while reverse connects target back to attacker.

| Shell | Listener | Connection | Common constraint |
| --- | --- | --- | --- |
| Bind | Target | Tester connects to target | Inbound firewall or NAT rules can block access. |
| Reverse | Tester | Target connects back | Routing and egress filtering can block the callback. |

> **Why reverse connections are common**
> An authorized tester may choose a reverse connection when the lab target can make an outbound connection but cannot accept a new inbound connection. Success still depends on routing, filtering, listener settings, and payload compatibility.

## Meterpreter and Payload Notes

**Key takeaway:** Match payload architecture and connection direction to the lab without treating payload selection as proof of access.

Payload names describe architecture and behavior, but the current process privileges control what an established session can do.

| Payload | Study meaning |
| --- | --- |
| `windows/meterpreter/reverse_tcp` | Windows Meterpreter reverse TCP payload. |
| `windows/exec` | Runs a predefined command with an x86 payload. |
| `windows/x64/exec` | Runs a predefined command with an x64 payload. |
| `payload/windows/adduser` | Creates a user only when the current privileges and settings permit it. |

> **No automatic privilege escalation**
> An add-user payload runs with the privileges of the current process. Administrative membership depends on the payload settings and the access already available; the payload does not create higher privileges by itself.

## Post-Exploitation Extensions and Windows Credential Stores

**Key takeaway:** Load extensions only inside an authorized Meterpreter session and treat credential material as sensitive data.

Meterpreter extensions add commands to an existing session; they do not create the session.

**Load Kiwi and inspect its command list**

```text
meterpreter > load kiwi
meterpreter > ?
Reference commands: creds_all and lsa_dump_sam
```

*Credential commands require explicit authorization and sufficient session privileges.*

| Item | Purpose |
| --- | --- |
| Kiwi | Meterpreter extension based on Mimikatz for authorized Windows credential inspection. |
| `creds_all` | Requests credential material exposed by supported Windows authentication packages. |
| `lsa_dump_sam` | Requests local account records and password hashes from SAM when privileges permit it. |
| Espia | Legacy screen-capture extension. |
| Stdapi `screenshot` | Modern standard Meterpreter screenshot command. |

> **Sensitive lab data**
> Run credential-related commands only with explicit authorization. Do not store, reuse, or publish extracted credentials or hashes.

## Exploit Completed but No Session

**Key takeaway:** Exploit completed means the framework finished the attempt; it does not prove that payload execution or session creation succeeded.

Read the output stage by stage and mark only directly observed events as successful.

#### Diagram: Exploit attempt and session result

A handler and service connection can succeed even when the trigger, payload, callback, or session remains unconfirmed.

Illustration URL: https://eng-asl.com/media/notes/security/metasploit/framework/exploit-session-outcome.webp

Diagram description: Metasploit attempt flow from handler and SMB connection through fingerprint, trigger, payload, callback, and a failed session result.

| Stage | Observed result |
| --- | --- |
| Reverse TCP handler on TCP 4444 | Successful |
| Connection to target SMB port 445 | Successful |
| Windows XP SP3 fingerprint | Successful |
| Vulnerability trigger | Unconfirmed |
| Payload execution | Unconfirmed |
| Reverse TCP callback | Unconfirmed |
| Meterpreter session | Failed |

**High-level failure categories**

- The vulnerability trigger did not succeed.
- The payload did not match the target architecture or environment.
- Routing, egress filtering, or listener settings blocked the callback.
- The target service or payload process crashed.
- The callback occurred but session initialization failed.

Verify each observation in the isolated lab. A fingerprint or completed module is not proof of compromise.

## Must Memorize: Choose the Exploit

**Key takeaway:** Compatibility is a chain: platform, version, preconditions, and reliability all need evidence.

Before selecting a module, match the target platform and architecture, confirm the product or service and exact version, identify required access and configuration, then read the module rank, side effects, and recovery notes.

> **A version match is not proof**
> A banner or version match is evidence to investigate. It does not prove that the target is exploitable, that the module is safe, or that a session will be created.

#### Diagram: Must memorize: exploit selection checklist

Check platform and architecture, service and exact version, required access and configuration, then module rank and side effects.

Illustration URL: https://eng-asl.com/media/notes/security/metasploit/framework/exploit-selection-checklist.webp

Diagram description: Four-card Metasploit exploit-selection checklist covering platform and architecture, target service and exact version, required access and configuration, and module rank, side effects, and recovery.

## Additional Extended Reference

### Module types

A module packages one kind of task in the framework.

- Use `search type:auxiliary` to narrow the catalog to supporting modules such as version scanners.
- Encoders change how bytes are represented. Encoding is not encryption and does not guarantee detection bypass.
- Post modules need an established session.

### Database initialization

`msfdb init` prepares the database and its connection configuration.

- On the Kali package, check the PostgreSQL service and `sudo msfdb status`. Start the service if it is stopped and initialize only if the database has never been configured.
- `sudo systemctl enable postgresql` schedules the service for startup at boot. The `--now` flag starts it immediately as well.
- If `db_status` shows no connection, inspect the running service and the connection configuration for your console user.

**Security Note:** `msfdb reinit` can remove existing database records. Back up records you need before resetting the database.

### Workspace management

A workspace is a named collection of Metasploit database records.

- `workspace` marks the active workspace with `*`. Imported hosts and services go to the current workspace.
- Use network controls such as a host-only virtual network to isolate the lab.

**Security Note:** `workspace -d lab01` deletes the workspace and its associated records. Switch away first and confirm you have saved any findings you need.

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

- A value such as `192.168.56.101` limits the example to one host. A range expands the scope to multiple addresses.

### RPORT

The port on the remote host where the module expects a service.

- Compare the module default with the observed lab service port and check whether the module accepts a different port.

### PORTS

The set of ports probed by a port scanner.

- The SYN scanner accepts a comma-separated selection like `21,22,25,80,445`. Consult `info` for its range syntax.

### THREADS

The number of scanner jobs the module can handle concurrently.

- Higher concurrency can increase traffic and load. Use the module default when checking behavior on one lab host.

### Staged payload

A staged payload consists of an initial stager and a separate stage.

- The stager establishes communication and loads the stage. Metasploit commonly separates the stage and stager names with `/`.

### Stageless payload

A stageless payload contains its code in a single delivery unit.

- Some names use `_` where related staged names use `/`. Confirm the type in the payload information.

### SYN scan

A half-open TCP probe sends a SYN and reads the response before completing a handshake.

- SYN-ACK indicates an open port. RST indicates a closed port. Filtering can prevent a response.
- Host discovery, retries, and packet filtering can lead to different results across scanners. TCP SYN probes remain visible to network monitors.

### Service version modules

An auxiliary version scanner queries a service for identifiable responses.

- Use `info` and `show options` to confirm the module's supported ports and TLS modes. A service's encrypted port alone gives no indication that a particular scanner can negotiate its TLS mode.
- Record the service, port, observed response, and scan date. Verify observations again if the service has changed.

### Exploit job

A background job is framework work that continues while the console remains available.

- A job can run without producing a target session. Use `jobs` for jobs and `sessions` for established sessions.

### Meterpreter session

A Meterpreter session is an established interaction channel, not a background job.

- Use `sessions -i 1` to enter session 1 after it appears in the sessions list.

### Bind shell

The target listens and the tester initiates the connection to it.

- The listening target port must be reachable through the lab firewall and network path.

### Reverse shell

The tester listens and the target initiates the callback.

- The target needs a route to the listener and permission to make the outbound connection.

### Payload architecture

The payload architecture must match the execution environment.

- A legacy 32-bit Windows XP lab commonly needs an x86 payload; verify the actual target before selection.

### Add-user privilege context

User creation inherits the privileges already available to the current process.

- Creating an account does not elevate the session by itself.

**Security Note:** Account changes alter the target. Use only a disposable authorized VM and remove test accounts after the exercise.

### Kiwi

Kiwi is a Meterpreter extension based on Mimikatz for Windows credential inspection.

- Load it only from an established Meterpreter session and use `?` to view available commands.

**Security Note:** Credential material is sensitive. Use only explicit lab authorization and do not retain extracted values.

### Windows SAM

SAM stores local Windows account records and password hashes, not plaintext passwords.

- The protected file is commonly located at `C:\Windows\System32\config\SAM`.
- Active Directory domain account data is stored primarily in `NTDS.dit` on a domain controller.

**Security Note:** Do not publish, reuse, or retain hashes obtained during an authorized exercise.

### Espia

Espia is a legacy Meterpreter screen-capture extension.

- Its historical command is `screengrab`; modern sessions normally use Stdapi instead.

### Stdapi screenshot

Stdapi supplies the standard Meterpreter `screenshot` command.

- Loading Espia is usually unnecessary for modern Meterpreter screen capture.

### No-session diagnosis

A completed attempt can stop before payload execution, callback, or session initialization.

- Separate observed successes from unconfirmed stages before changing the lab configuration.

## References and Source Attribution

- Author: [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/) (https://eng-asl.com/)
- Canonical article: https://eng-asl.com/notes/security/metasploit/framework/
- Security section index: https://eng-asl.com/notes/security/
- The examples use host 192.168.56.101 on the private 192.168.56.0/24 subnet to illustrate an isolated lab.
- [Kali Linux Metasploit setup](https://www.kali.org/docs/tools/starting-metasploit-framework-in-kali/): PostgreSQL and msfdb commands for the Kali package.
- [Metasploit database support](https://docs.metasploit.com/docs/using-metasploit/intermediate/metasploit-database-support.html): Database setup, connection checks, and reset behavior.
- [Metasploit console and modules](https://docs.metasploit.com/docs/using-metasploit/basics/using-metasploit.html): Module search, selection, and options.
- [Metasploit payload types](https://docs.metasploit.com/api/Msf/Payload/Type.html): Framework definitions for singles, stages, and stagers.
- [Nmap TCP SYN scan](https://nmap.org/book/synscan.html): TCP response patterns and port states.
