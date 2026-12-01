# SMTP (Simple Mail Transfer Protocol)

> A compact SMTP field reference for service discovery, TLS, EHLO capabilities, manual mail sessions, response codes, and relay risks.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/footprinting/smtp/
- **Markdown URL:** https://eng-asl.com/notes/security/footprinting/smtp.md
- **Category:** Security / Footprinting
- **Published:** 2026-11-30
- **Updated:** 2026-12-01
- **Ports:** TCP 25 / 465 / 587
- **Daemon:** Postfix / Exim / OpenSMTPD
- **Tags:** Security, Footprinting, SMTP, Email, TLS, Enumeration

## Fundamentals

**Key takeaway:** SMTP sends outgoing messages; IMAP and POP3 provide access to the recipient's mailbox.

SMTP is an application-layer, text-based protocol for sending and relaying outgoing email.

Examples use the fictional lab host mail.lab.example at 192.0.2.25. Replace it with your authorized target; use only controlled accounts and messages.

- Reference: [IMAP & POP3: mailbox access and retrieval](/notes/security/footprinting/imap-pop3/)

#### Diagram: How an email reaches its recipient

Submission, server-to-server relay, and local delivery are distinct stages. IMAP or POP3 reads the delivered message.

Illustration URL: https://eng-asl.com/media/notes/security/footprinting/smtp/smtp-mail-flow.webp

Diagram description: White diagram showing submission on TCP 587 with STARTTLS or 465 with implicit TLS, relay on TCP 25, local delivery, and recipient access using IMAP or POP3.

- Submission, server-to-server relay, and local delivery are distinct stages. IMAP or POP3 reads the delivered message.

## Ports & Encryption

**Key takeaway:** TCP 25 is used for relay; 587 upgrades with STARTTLS, while 465 starts with TLS.

Separate server relay from client submission when interpreting an exposed port.

**SMTP ports**

| Port | Purpose | Encryption |
| --- | --- | --- |
| TCP 25 | Server-to-server mail relay | Plaintext or STARTTLS, according to policy. |
| TCP 465 | Client submission (submissions) | Implicit TLS. |
| TCP 587 | Client submission | Usually STARTTLS; authenticate only after TLS. |

Implicit TLS starts with the TCP connection; STARTTLS upgrades an existing plaintext session (called STLS in POP3). Inspect the certificate subject, SANs, issuer, expiry, and negotiated TLS version; organization details are useful only when present and trustworthy.

## Footprinting & Enumeration

**Key takeaway:** Record the greeting and EHLO extensions, then compare capabilities before and after TLS.

Start with service identification, then inspect advertised features before authenticating.

**Discover SMTP services**

```bash
$ nmap -sV -sC -p25,465,587 192.0.2.25
```

*Record open ports, service/version hints, hostname, and script output. Certificate and capability details depend on which scripts run.*

**Enumerate SMTP capabilities**

```bash
$ nmap -sV -p25,465,587 --script smtp-commands,ssl-cert 192.0.2.25
```

*Look for EHLO extensions such as SIZE, AUTH, and STARTTLS; compare results across relay and submission ports.*

Capture the 220 banner, send EHLO lab.example, and save the 250 capability lines. AUTH may appear only after TLS; after a STARTTLS upgrade, send EHLO again. A banner is a clue, not proof of an exact software build.

**Identify SMTP with Metasploit**

```text
msf6 > use auxiliary/scanner/smtp/smtp_version
msf6 auxiliary(scanner/smtp/smtp_version) > set RHOSTS 192.168.56.101
msf6 auxiliary(scanner/smtp/smtp_version) > show options
msf6 auxiliary(scanner/smtp/smtp_version) > show missing
msf6 auxiliary(scanner/smtp/smtp_version) > run
```

*Module options determine the supported port and TLS behavior. Review the options before running the scanner against the isolated lab host.*

- Reference: [Open the Metasploit Framework reference](/notes/security/metasploit/framework/)

## Connection Methods

**Key takeaway:** Choose the connection method that matches the port and verify TLS before authentication.

Use plaintext for banner inspection; choose an encrypted session before credentials or message content.

**Plaintext banner on port 25**

```bash
$ nc 192.0.2.25 25
```

*Look for 220, then issue EHLO lab.example and QUIT. If the server requires CRLF, use a compatible Netcat CRLF option or send commands with printf 'EHLO lab.example\r\nQUIT\r\n' | nc 192.0.2.25 25.*

**Implicit TLS on port 465**

```bash
$ openssl s_client -connect 192.0.2.25:465 -servername mail.lab.example -crlf -quiet
```

*TLS starts immediately; wait for the SMTP greeting, then send EHLO.*

**STARTTLS on port 587**

```bash
$ openssl s_client -starttls smtp -connect 192.0.2.25:587 -servername mail.lab.example -crlf -quiet
```

*OpenSSL performs the TLS upgrade. Send EHLO again to inspect capabilities inside TLS.*

OpenSSL: -crlf sends the line endings expected by mail protocols; -servername supplies TLS SNI. These diagnostic sessions do not enforce certificate verification: add -verify_return_error -verify_hostname mail.lab.example -CAfile ./lab-ca.pem to validate against your lab CA.

## Essential Protocol Commands

**Key takeaway:** The envelope identifies routing addresses; DATA carries the message headers and body.

Issue commands interactively and wait for each response before continuing.

**SMTP command reference**

| Command | Purpose / what to look for |
| --- | --- |
| HELO lab.example | Identify the client using basic SMTP. |
| EHLO lab.example | Identify the client and request extended capabilities (250 lines). |
| MAIL FROM:<sender@lab.example> | Set the envelope sender; separate from the visible From header. |
| RCPT TO:<recipient@lab.example> | Set the envelope recipient; inspect acceptance or rejection. |
| DATA | Request message entry; wait for 354 before sending headers/body. |
| RSET | Discard the current mail transaction without disconnecting. |
| QUIT | End the session; normally receives 221. |

**Important response codes**

| Code | Meaning |
| --- | --- |
| 220 | Service ready. |
| 250 | Requested action accepted; after DATA, queued/accepted, not proof of final delivery. |
| 354 | Ready for message headers and body. |
| 550 | Permanent rejection; reason may be mailbox, policy, or relay restrictions. |

## Practical Workflow

**Key takeaway:** Discover, inspect TLS, connect, then follow each server reply through a controlled session.

Walk through discovery, encrypted interaction, and a controlled delivery test.

Discover Ports → Identify Service & Version → Inspect TLS & Capabilities → Connect → Interact → Record Findings

**Tool selection**

| Tool | Use |
| --- | --- |
| Nmap | Discover ports, identify services, and enumerate capabilities. |
| Netcat | Read plaintext banners and issue commands without credentials. |
| OpenSSL | Inspect TLS and interact through an encrypted connection. |
| cURL | List mailboxes or retrieve a lab message with a password prompt. |

**Controlled SMTP session**

```text
> EHLO lab.example
> MAIL FROM:<sender@lab.example>
> RCPT TO:<recipient@lab.example>
> DATA
> From: sender@lab.example
> To: recipient@lab.example
> Subject: SMTP Test
>
> This is a test message.
> .
> QUIT
```

*Run line by line after connecting to an isolated lab server configured to accept this test. Wait for 250 at envelope steps and 354 before entering message data; submission servers commonly require authentication first.*

Keep the blank line between headers and body. A single period on its own line ends DATA; wait for the final 250 before QUIT, then confirm receipt in the controlled mailbox.

Record the port, banner, TLS result, EHLO extensions, envelope responses, and final queue response. Local recipient acceptance alone does not establish an open relay.

## Dangerous Settings & Security Risks

**Key takeaway:** Relay policy, sender identity, transport security, and daemon patch status are separate checks.

Record the observed behavior and affected configuration; do not infer a vulnerability from a product name alone.

**SMTP risk checklist**

- Open relay: accepting unauthorized third-party relay can enable spam. Review relay restrictions; any delivery check must use controlled domains and recipients.
- Email spoofing: SMTP envelope acceptance does not validate the visible From header. Review sender restrictions and SPF, DKIM, and DMARC policy together.
- Plaintext authentication: credentials can be observed when AUTH is allowed without TLS; base64 encoding is not encryption.
- Outdated software: match the installed package and vendor backports against advisories, rather than trusting the banner alone.
- CVE-2020-7247: historical OpenSMTPD remote code execution through address handling. Relevant only to affected releases and configurations; verify vendor patch status.

## References and Source Attribution

- Author: [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/) (https://eng-asl.com/)
- Canonical article: https://eng-asl.com/notes/security/footprinting/smtp/
- Security section index: https://eng-asl.com/notes/security/
- Examples use fictional lab hosts and controlled accounts for authorized testing.
- [SMTP: RFC 5321](https://www.rfc-editor.org/rfc/rfc5321)
- [Mail submission/access TLS: RFC 8314](https://www.rfc-editor.org/rfc/rfc8314)
- [OpenSSL s_client](https://docs.openssl.org/3.6/man1/openssl-s_client/)
- [Nmap smtp-commands](https://nmap.org/nsedoc/scripts/smtp-commands.html)
- [CVE-2020-7247: Debian security tracker](https://security-tracker.debian.org/tracker/CVE-2020-7247)
