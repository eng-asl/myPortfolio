# Metasploit Framework Quick Reference

> A quick reference for msfconsole, PostgreSQL workspaces, Nmap imports, module options, and service enumeration in authorized labs.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/metasploit/framework/
- **Markdown URL:** https://eng-asl.com/notes/security/metasploit/framework.md
- **Category:** Security / Metasploit
- **Published:** 2026-12-01
- **Updated:** 2026-12-01
- **Ports:** Module-specific ports
- **Daemon:** PostgreSQL (optional database)
- **Tags:** Security, Metasploit, PostgreSQL, Nmap, Enumeration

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
