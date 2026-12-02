# Callbacks & Handlers

> Bind versus reverse TCP, inbound and outbound, matching receivers, and a handler that survives its first session.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/meterpreter/callbacks-handlers/
- **Markdown URL:** https://eng-asl.com/notes/security/meterpreter/callbacks-handlers.md
- **Category:** Security / Meterpreter
- **Published:** 2026-12-02
- **Updated:** 2026-12-02
- **Ports:** Lab-specific
- **Daemon:** Metasploit Framework
- **Tags:** Security, Meterpreter, Metasploit, Study

## Who Listens and Who Connects?

**Key takeaway:** Inbound and outbound describe traffic relative to a specific endpoint.

#### Diagram: Bind and reverse TCP: fixed hosts and explicit directions

The blue tester stays left and the gold target stays right. Bind starts tester to target; reverse starts target to tester. Inbound and outbound labels are relative to each host.

Diagram description: The blue tester stays left and the gold target stays right. Bind starts tester to target; reverse starts target to tester. Inbound and outbound labels are relative to each host.

| Model | Tester / Kali (left) | Target / Windows (right) | Connection initiator |
| --- | --- | --- | --- |
| Bind | Connects outbound | Listens; receives inbound | Tester → target |
| Reverse | Listens; receives inbound | Connects outbound | Target → tester |

Keep the tester left and the target right in both drawings. Once TCP is established, data can flow both ways. Reverse connections still depend on routing, egress filtering, and listener reachability; the direction alone does not bypass a firewall.

- Reference: [Shell direction diagram](/notes/security/metasploit/framework/#part-bind-reverse-shells)

## Match the Callback to the Receiver

**Key takeaway:** The transport and payload protocol must agree on both sides.

| Field | Meaning in this reverse TCP example | Check |
| --- | --- | --- |
| PAYLOAD | The session protocol and packaging | Meterpreter versus shell; staged versus stageless |
| LHOST | Callback address reachable from the lab target | A lab interface address, not an unrelated interface or target-side loopback |
| LPORT | Callback destination / handler listening port | The same port and an available local binding |

A plain shell receiver such as Netcat cannot perform the stage exchange and Meterpreter protocol handling just because the TCP port matches. A file named .exe does not tell you which protocol it contains.

## Configure a Lab Handler

**Key takeaway:** The handler receives a compatible payload connection; it does not exploit the target by itself.

**Reverse TCP handler for an isolated Windows VM**

```text
$ use exploit/multi/handler
$ set PAYLOAD windows/meterpreter/reverse_tcp
$ set LHOST 192.168.56.10
$ set LPORT 4242
$ set ExitOnSession false
$ show options
$ exploit -j
$ jobs
$ sessions
```

192.168.56.10 and 4242 are illustrative lab endpoint values. Confirm reachability and the exact payload used by your VM. The receiver alone creates no session: the corresponding lab payload must run and successfully initialize its connection.

## ExitOnSession, Jobs, and Sessions

**Key takeaway:** Continuing to listen and running in the background are separate settings.

| Setting / action | Effect | Does not imply |
| --- | --- | --- |
| ExitOnSession false | Keep the handler available after creating a session | Persistence, guaranteed reconnection, or infinite session lifetime |
| exploit -j | Run the module as a background job | A session already exists |
| background | Leave an active session interactive view | The session was terminated |
| Close a session | End that session | The handler job has stopped |

Test a second independent connection, then check both jobs and sessions. A surviving listener does not guarantee another session if a process stops, cannot reach it, or uses a different protocol. End the handler job separately when finished.

## Ports Are Endpoints, Not Stealth Settings

**Key takeaway:** Changing 4444 is not evidence that a connection will evade detection.

Choose an unused port that fits the lab network policy. Ports such as 1080, 1090, 2000, or 4242 have no universal concealment property. Detection may use protocol bytes, traffic behavior, process context, and reputation; port-independent protocol inspection exists.

Distinguish firewall policy (whether the connection is allowed) from IDS/IPS or endpoint classification (what behavior the system observes). A permitted connection can still be recorded or detected.

## References and Source Attribution

- Author: [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/) (https://eng-asl.com/)
- Canonical article: https://eng-asl.com/notes/security/meterpreter/callbacks-handlers/
- Security section index: https://eng-asl.com/notes/security/
- Personal study examples use isolated virtual machines. Source-analysis observations are identified separately from runtime evidence.
- [Rapid7 handler example (legacy generator section)](https://docs.rapid7.com/metasploit/use-meterpreter-locally-without-an-exploit/): Handler lifecycle example; its msfpayload generation instructions are historical.
- [Zeek protocol detection independent of ports](https://docs.zeek.org/en/v6.2.1/logs/dpd.html)
