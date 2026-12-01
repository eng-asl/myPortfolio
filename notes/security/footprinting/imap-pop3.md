# IMAP & POP3 (Mail Access Protocols)

> Practical IMAP and POP3 footprinting notes: ports, TLS, capabilities, mailbox enumeration, message retrieval, and Dovecot authentication risks.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/footprinting/imap-pop3/
- **Markdown URL:** https://eng-asl.com/notes/security/footprinting/imap-pop3.md
- **Category:** Security / Footprinting
- **Published:** 2026-11-30
- **Updated:** 2026-12-01
- **Ports:** TCP 143 / 993 / 110 / 995
- **Daemon:** Dovecot / Courier
- **Tags:** Security, Footprinting, IMAP, POP3, Dovecot, Email, TLS, Enumeration

## Fundamentals

**Key takeaway:** IMAP synchronizes server mailbox state; POP3 retrieves messages for local use.

IMAP and POP3 access incoming mail; SMTP handles sending.

IMAP (Internet Message Access Protocol) manages messages and folders on a remote mail server and synchronizes mailbox state across devices.

POP3 (Post Office Protocol Version 3) retrieves messages for local storage. It does not provide full two-way mailbox synchronization, and retrieval does not itself delete messages.

**Mail protocols at a glance**

| Feature | SMTP | IMAP | POP3 |
| --- | --- | --- | --- |
| Main function | Send / relay | Access / synchronize | Retrieve / download |
| Standard ports | 25, 587 | 143 | 110 |
| Implicit TLS | 465 | 993 | 995 |
| TLS upgrade | STARTTLS | STARTTLS | STLS |

Examples use the fictional lab host mail.lab.example at 192.0.2.25. Replace it with your authorized target; use only controlled accounts and messages.

- Reference: [SMTP: sending, relay, and submission](/notes/security/footprinting/smtp/)

#### Diagram: Synchronize with IMAP, retrieve with POP3

IMAP shares mailbox state across devices. POP3 downloads messages; deletion remains a separate action.

Illustration URL: https://eng-asl.com/media/notes/security/footprinting/imap-pop3/imap-pop3-mail-access.webp

Diagram description: White diagram contrasting IMAP synchronization on 993 or STARTTLS on 143 with POP3 retrieval on 995 or STLS on 110. Retrieval does not automatically delete messages.

- IMAP shares mailbox state across devices. POP3 downloads messages; deletion remains a separate action.

## Ports & Encryption

**Key takeaway:** Use 993 and 995 for implicit TLS, or upgrade 143 with STARTTLS and 110 with STLS.

Identify the transport before sending authentication commands.

**IMAP & POP3 ports**

| Port | Protocol | Encryption |
| --- | --- | --- |
| TCP 143 | IMAP | Plaintext / STARTTLS |
| TCP 993 | IMAP | Implicit TLS |
| TCP 110 | POP3 | Plaintext / STLS |
| TCP 995 | POP3 | Implicit TLS |

Implicit TLS starts with the TCP connection; STARTTLS upgrades an existing plaintext session (called STLS in POP3). Inspect the certificate subject, SANs, issuer, expiry, and negotiated TLS version; organization details are useful only when present and trustworthy.

## Footprinting & Enumeration

**Key takeaway:** Enumerate IMAP and POP3 separately and record their capabilities and certificate evidence.

Enumerate IMAP and POP3 separately, then compare their hostname, TLS, and authentication evidence.

**Discover IMAP**

```bash
$ nmap -sV -sC -p143,993 192.0.2.25
```

*Look for IMAP version, server banner, capability output, and any certificate details.*

**Discover POP3**

```bash
$ nmap -sV -sC -p110,995 192.0.2.25
```

*Record the POP3 banner, version hints, TLS support, and script output.*

**Request capabilities and certificates**

```bash
$ nmap -sV -p110,143,993,995 --script imap-capabilities,pop3-capabilities,ssl-cert 192.0.2.25
```

*Look for IMAP AUTH mechanisms, LOGINDISABLED or STARTTLS, and POP3 SASL or STLS. Capabilities may change after TLS or authentication.*

Certificate names may reveal a mail hostname; banners and capabilities may suggest the implementation. Mailbox names, message headers, senders, recipients, and content require an authorized account; capture only the lab evidence you need.

Module options determine the supported port and TLS behavior. Review the options for each scanner before running it against the isolated lab host.

**Identify IMAP with Metasploit**

```text
msf6 > use auxiliary/scanner/imap/imap_version
msf6 auxiliary(scanner/imap/imap_version) > set RHOSTS 192.168.56.101
msf6 auxiliary(scanner/imap/imap_version) > show options
msf6 auxiliary(scanner/imap/imap_version) > show missing
msf6 auxiliary(scanner/imap/imap_version) > run
```

- Reference: [Open the Metasploit Framework reference](/notes/security/metasploit/framework/)

**Identify POP3 with Metasploit**

```text
msf6 > use auxiliary/scanner/pop3/pop3_version
msf6 auxiliary(scanner/pop3/pop3_version) > set RHOSTS 192.168.56.101
msf6 auxiliary(scanner/pop3/pop3_version) > show options
msf6 auxiliary(scanner/pop3/pop3_version) > show missing
msf6 auxiliary(scanner/pop3/pop3_version) > run
```

- Reference: [Open the Metasploit Framework reference](/notes/security/metasploit/framework/)

## Connection Methods

**Key takeaway:** Match the client tool to the TLS mode; require certificate validation for authenticated access.

Netcat is for plaintext banner/capability inspection; use OpenSSL or cURL with TLS for authenticated access.

**IMAP plaintext**

```bash
$ nc 192.0.2.25 143
```

*Read the greeting, then send a1 CAPABILITY and a2 LOGOUT without logging in.*

**IMAP implicit TLS**

```bash
$ openssl s_client -connect 192.0.2.25:993 -servername mail.lab.example -crlf -quiet
```

*Connect directly with TLS; send a1 CAPABILITY and inspect tagged completion replies.*

**IMAP STARTTLS**

```bash
$ openssl s_client -starttls imap -connect 192.0.2.25:143 -servername mail.lab.example -crlf -quiet
```

*OpenSSL upgrades the session. Request CAPABILITY again inside TLS before authenticating.*

**POP3 plaintext**

```bash
$ nc 192.0.2.25 110
```

*Read +OK, then send CAPA and QUIT. Do not send USER/PASS over plaintext.*

**POP3 implicit TLS**

```bash
$ openssl s_client -connect 192.0.2.25:995 -servername mail.lab.example -crlf -quiet
```

*Connect directly with TLS and inspect +OK before authentication.*

**POP3 STLS**

```bash
$ openssl s_client -starttls pop3 -connect 192.0.2.25:110 -servername mail.lab.example -crlf -quiet
```

*OpenSSL sends STLS before login. Request CAPA again after the TLS upgrade.*

OpenSSL: -crlf sends the line endings expected by mail protocols; -servername supplies TLS SNI. These diagnostic sessions do not enforce certificate verification: add -verify_return_error -verify_hostname mail.lab.example -CAfile ./lab-ca.pem to validate against your lab CA.

If Netcat does not send CRLF, use its implementation-specific CRLF option or printf with explicit \r\n line endings. OpenSSL examples already use -crlf.

**IMAP mailbox list with cURL**

```bash
$ curl -k -v --user labuser imaps://192.0.2.25/
```

*Prompts for the lab password; inspect the mailbox listing and verbose capability exchange.*

**Require IMAP STARTTLS with cURL**

```bash
$ curl -k -v --ssl-reqd --user labuser imap://192.0.2.25/
```

*--ssl-reqd requires a successful TLS upgrade; a missing STARTTLS capability should fail the connection.*

**POP3 message list with cURL**

```bash
$ curl -k -v --user labuser pop3s://192.0.2.25/
```

*Prompts for the password and lists message numbers and sizes.*

**Retrieve POP3 message 1**

```bash
$ curl -k --user labuser pop3s://192.0.2.25/1
```

*Prints message 1, if present; retrieval does not issue DELE.*

The -k examples bypass certificate verification for controlled labs only. For verified TLS, remove -k, use a hostname matching the certificate, and add --cacert ./lab-ca.pem when using a private lab CA; verbose logs may contain sensitive session data.

## Essential Protocol Commands

**Key takeaway:** IMAP uses tagged commands; POP3 replies with +OK or -ERR and handles deletion separately.

Use message numbers returned by the current session; message 1 is only an example and may not exist.

**IMAP command reference**

| Command | Purpose / what to look for |
| --- | --- |
| a1 CAPABILITY | List supported extensions and authentication mechanisms. |
| a2 LOGIN labuser labpassword | Authenticate over TLS; unavailable when LOGIN is disabled. |
| a3 LIST "" * | List all visible mailboxes. |
| a4 SELECT INBOX | Select INBOX, usually read-write if permitted. |
| a5 EXAMINE INBOX | Open INBOX read-only. |
| a6 SEARCH ALL | Return message sequence numbers in the selected mailbox. |
| a7 FETCH 1 BODY[] | Retrieve message 1; can set the \Seen flag in a read-write mailbox. |
| a8 FETCH 1 BODY.PEEK[] | Retrieve message 1 without implicitly setting \Seen. |
| a9 STORE 1 +FLAGS (\Seen) | Mark message 1 as read; requires a writable mailbox. |
| a10 LOGOUT | End the session. |

IMAP tags such as a1 and a2 match commands to completion responses. Wait for the matching tagged OK, NO, or BAD; untagged lines begin with * and can arrive before completion.

**POP3 command reference**

| Command | Purpose / what to look for |
| --- | --- |
| CAPA | List supported capabilities, when implemented. |
| USER labuser | Select the username. |
| PASS labpassword | Authenticate; send only after TLS is established. |
| STAT | Return message count and total size in octets. |
| LIST | List message numbers and sizes. |
| RETR 1 | Retrieve message 1, including headers. |
| DELE 1 | Mark message 1 for deletion in this session. |
| RSET | Cancel all pending deletion marks. |
| NOOP | Check that the session is still active. |
| STLS | Upgrade to TLS before authentication, if advertised. |
| QUIT | End the session; after login, commit pending deletions. |

POP3 replies begin with +OK or -ERR. DELE marks a message; deletion is normally committed when QUIT successfully enters the update phase after authentication. RETR alone does not delete mail; use RSET before QUIT to cancel pending deletions.

## Practical Workflow

**Key takeaway:** Inspect capabilities, authenticate inside TLS, and list a mailbox before fetching a message.

Establish an encrypted connection and use valid credentials for an authorized mailbox.

Discover Ports → Identify Service & Version → Inspect TLS & Capabilities → Connect → Interact → Record Findings

**Tool selection**

| Tool | Use |
| --- | --- |
| Nmap | Discover ports, identify services, and enumerate capabilities. |
| Netcat | Read plaintext banners and issue commands without credentials. |
| OpenSSL | Inspect TLS and interact through an encrypted connection. |
| cURL | List mailboxes or retrieve a lab message with a password prompt. |

**IMAP: read-only mailbox enumeration**

```text
> a1 LOGIN labuser labpassword
> a2 LIST "" *
> a3 EXAMINE INBOX
> a4 SEARCH ALL
> a5 FETCH 1 BODY.PEEK[]
> a6 LOGOUT
```

*Send one command at a time and wait for its tagged completion. EXAMINE is the read-only alternative to SELECT; fetch 1 only if SEARCH returns it. Credentials here are fictional.*

**POP3: retrieve a lab message**

```text
> CAPA
> USER labuser
> PASS labpassword
> STAT
> LIST
> RETR 1
> QUIT
```

*Use an already encrypted connection. Wait for each reply and retrieve 1 only if LIST contains it; this workflow deliberately includes no DELE.*

Record service/version hints, certificate names, TLS behavior, authentication capabilities, mailbox names, and relevant message headers. Note the distinction between successful authentication and actual mailbox access.

## Dangerous Settings & Security Risks

**Key takeaway:** Protect credentials in transit and in logs, and check Dovecot settings against its installed version.

Check credential transport, account policy, logging, and version-specific configuration.

**Dovecot authentication settings (2.3 names)**

| Setting | Behavior / risk |
| --- | --- |
| auth_debug | Detailed authentication diagnostics; normally hides passwords, but can expose account and backend details. |
| auth_debug_passwords | Removes password hiding in authentication debug logs; can expose plaintext credentials. |
| auth_verbose | Logs failed authentication attempts; useful for auditing, with appropriate log access controls. |
| auth_verbose_passwords | Can log failed passwords in plain or hashed form depending on the value; hashes remain sensitive. |
| auth_anonymous_username | Maps the anonymous identity to an account; does not independently enable anonymous authentication. |

These are Dovecot 2.3-era setting names; check the documentation for the installed version before applying configuration. Anonymous access also requires an enabled anonymous authentication mechanism and supporting account configuration.

**Mail access risk checklist**

- Plaintext USER/PASS or IMAP LOGIN exposes credentials; enforce TLS before password authentication.
- Weak or default credentials permit mailbox access even when transport encryption is correct.
- Missing TLS or failed STARTTLS/STLS upgrades should stop authentication, not trigger a plaintext fallback.
- Verbose banners can disclose software or internal hostnames; validate version hints before reporting a vulnerability.
- Authentication and protocol debug logs may expose passwords, account names, and message data; restrict access and disable unnecessary sensitive logging.

## References and Source Attribution

- Author: [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/) (https://eng-asl.com/)
- Canonical article: https://eng-asl.com/notes/security/footprinting/imap-pop3/
- Security section index: https://eng-asl.com/notes/security/
- Examples use fictional lab hosts and controlled accounts for authorized testing.
- [IMAP: RFC 9051](https://www.rfc-editor.org/rfc/rfc9051)
- [POP3: RFC 1939](https://www.rfc-editor.org/rfc/rfc1939)
- [Dovecot 2.3 authentication settings](https://doc.dovecot.org/2.3/settings/core/)
- [cURL options](https://curl.se/docs/manpage.html)
- [Nmap IMAP capabilities](https://nmap.org/nsedoc/scripts/imap-capabilities.html)
- [Nmap POP3 capabilities](https://nmap.org/nsedoc/scripts/pop3-capabilities.html)
