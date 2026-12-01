# Metasploit Framework Notes Design

## Goal

Add one comprehensive Metasploit Framework note that is quick to search during study and lab work. Metasploit is its own security subject and must not be placed under Footprinting.

## Information Architecture

- Add a top-level Security section named `Metasploit`.
- Add one note inside it named `Metasploit Framework Quick Reference`.
- Keep the content in one note for now. Do not split it into separate database, scanning, payload, or enumeration articles.
- Make the note directly discoverable from the main Notes list, search index, Security shelf, topic pages, sitemap, Markdown export, and AI-readable text exports.
- Use a stable route under the existing Security notes conventions: `/notes/security/metasploit/framework/`.

## Reading Experience

Use the same visual language as the FTP, SMTP, and IMAP/POP3 notes: compact bordered sections, terminal cards with copy controls, highlighted takeaways, tables, sticky table of contents, and in-article search.

Keep the visible article concise enough to scan. Show the learning sequence and commands readers need most often. Put supporting explanations behind the existing inspector pop-ups so readers can open details without losing their place.

The note uses these visible sections:

1. Framework Fundamentals
2. Database and PostgreSQL
3. Workspaces and Stored Findings
4. Nmap Integration
5. Console Commands and Search Filters
6. Module Options
7. Payload Types
8. Framework Directories
9. Port Scanning
10. Service Enumeration
11. Quick Recall Workflow

Each section has a one-sentence takeaway. The final section presents the complete recall sequence:

`db_status -> workspace -> db_nmap -> hosts/services -> search -> use -> info -> show options -> set -> show missing -> run`

## Pop-up Reference Content

Inspector pop-ups provide focused explanations for:

- Auxiliary, payload, encoder, exploit, post, evasion, and NOP module types.
- Database availability, `msfdb init`, and the difference between enabling PostgreSQL and initializing the Metasploit database.
- Workspace behavior and the fact that a workspace organizes records but does not isolate a network.
- `LHOST`, `LPORT`, `RHOST`, `RHOSTS`, `RPORT`, `PORTS`, and `THREADS`.
- Staged and stageless payloads.
- SYN scanning behavior and privilege requirements.
- Service-version scanners for SMB, SSH, FTP, SMTP, IMAP, POP3, and HTTP.

Pop-ups reuse the existing focus management, close button, Escape handling, responsive sizing, and focus restoration behavior.

## Visual Aid

Add one white educational diagram using the established gold, blue, green, and charcoal palette. It shows the Metasploit study workflow from database and workspace setup through discovery, module selection, configuration, validation, execution, and documentation. The diagram appears inline and supports the existing enlarged view.

## Protocol Note Snippets

Add a small `Metasploit Enumeration` block to the existing FTP, SMTP, and IMAP/POP3 notes. Each block contains only:

- The appropriate version-scanner module path.
- A short `use`, `set RHOSTS`, `show options`, `show missing`, `run` example.
- A link to the central Metasploit note.

Keep the existing manual Nmap, OpenSSL, cURL, Netcat, and protocol-session examples. Do not duplicate the central Metasploit workflow. Do not imply that a version banner proves a vulnerability or that a scanner supports every encrypted port.

SSH, SMB, and standalone Nmap articles are outside this update. No exploit chains, payload generation walkthroughs, credential lists, or production targets are added.

## Content Rules

- Use concise English suitable for an exam quick reference.
- Use the isolated documentation addresses from the source note only in lab examples.
- State that examples are for authorized labs and CTFs.
- Explain that encoding is not encryption and does not guarantee detection bypass.
- Explain that the database is optional for standalone modules but required for stored hosts, services, vulnerabilities, and workspaces.
- Explain that `show missing` checks required values but does not prove the configuration is correct.
- Prefer full module paths in reproducible examples because search-result indices change.
- Treat version output as evidence to investigate, not proof of vulnerability.

## Failure Handling

- If the database is disconnected, direct the reader to check PostgreSQL and Metasploit database status before initialization.
- Warn that routine use of `msfdb reinit` can remove stored records.
- Warn that deleting a workspace removes its associated database records.
- Note that raw-packet scans generally need privileges and that discovery or filtering can affect scan results.
- Keep authentication-testing guidance limited to designated lab accounts and controlled credentials.

## Verification

- Validate the new route, Security section, main Notes listing, topic routes, Markdown export, search API, sitemap, and internal links.
- Check every terminal copy control and confirm multiline commands retain their formatting.
- Verify in-article search finds visible text and pop-up reference content.
- Verify all inspector pop-ups and the diagram enlarge view with keyboard focus restoration.
- Test desktop, narrow desktop, tablet, and mobile widths without horizontal overflow.
- Run the current security-note tests and a full production build.
- Scan authored and rendered Notes content for unwanted tool-authoring names.
- Publish only the Notes source and required static output after the implementation is reviewed.
