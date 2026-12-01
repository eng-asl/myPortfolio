# Security Concepts Notes Design

## Goal

Clarify the existing bind-versus-reverse shell diagram and add two standalone Security notes: Pivoting & Lateral Movement and Understanding CVE.

## Information architecture

- Keep the Metasploit article at `/notes/security/metasploit/framework/`.
- Add `/notes/security/post-exploitation/pivoting-lateral-movement/`.
- Add `/notes/security/vulnerability-management/understanding-cve/`.
- Register both folders in the existing Security registry so Notes, topics, search, sitemap, Markdown, and AI exports discover them through the current pipeline.

## Visual system

- Rebuild the shell-direction diagram with the attacker fixed on the left in blue and the target fixed on the right in gold.
- In the bind row, the target listens and the attacker connects left-to-right.
- In the reverse row, the attacker listens and the target connects back right-to-left.
- Create a linear pivoting diagram: External Attacker → Pivot Host → Internal Network → Internal Host.
- Create a compact CVE relationship diagram: CVE identity, CPE affected product, CWE weakness type, CAPEC attack pattern, and CVSS severity.
- Use the established white background, charcoal text, blue/gold endpoints, green path, and restrained red warning accents. Keep text short and large.

## Pivoting article

- Explain pivoting, pivot host, port forwarding, tunneling, SOCKS, Proxychains, DMZ, privilege escalation, and lateral movement with short definitions.
- Separate route creation from host-to-host access: pivoting exposes a path; lateral movement uses access on one host to reach and obtain access on another.
- Present one authorized-lab SSH dynamic-forwarding example and one Proxychains TCP-connect scan example.
- Explain why SOCKS does not transport raw SYN scans and why `-sT` is used in the example.
- Avoid persistence, evasion, credential theft, or production targeting.

## CVE article

- Explain CVE, CVSS, CWE, CPE, and CAPEC without treating them as interchangeable.
- Explain `CVE-YEAR-SEQUENCE`, zero-day, and N-day in concise language.
- State that a vulnerability can exist without a public exploit and that a CVE is an identifier, not exploit code.
- Use MITRE/CVE, NVD, FIRST CVSS, CWE, CPE, CAPEC, CVE Details, Exploit-DB, and the supplied LinkedIn post as references.
- Keep the article useful for triage: identify the affected product and version, read severity and vector, confirm references, and check exploit availability separately.

## Verification

- Add registry and content tests before implementation.
- Generate Markdown and image manifests through existing scripts.
- Run focused note tests, a production build, and one browser matrix at 1920, 960, 375, and 320 pixels.
- Publish only Notes routes, Notes media, search, sitemap, and the dedicated static asset namespace.
