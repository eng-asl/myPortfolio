import type { SecurityNoteEntry } from "@/types/security-notes";

export const metasploitNote: SecurityNoteEntry = {
  slug: "framework",
  folderSlug: "metasploit",
  folderTitle: "Metasploit & Meterpreter",
  title: "Metasploit Framework Quick Reference",
  summary:
    "Metasploit Framework is an open-source, modular penetration-testing toolkit.",
  publishedAt: "2026-12-01",
  updatedAt: "2026-12-05",
  difficulty: "Toolkit",
  readingTime: 14,
  tags: ["Security", "Metasploit", "PostgreSQL", "Nmap", "Enumeration", "Meterpreter", "Sessions"],
  protocolBadge: "Security Toolkit",
  ports: "Module-specific ports",
  daemon: "PostgreSQL (optional database)",
  inlineInspectorsOnly: true,
  quickFacts: [
    { label: "Console", value: "msfconsole" },
    { label: "Storage", value: "PostgreSQL and workspaces.", inspectorId: "database-initialization" },
    { label: "Discovery", value: "Nmap imports and auxiliary scanners." }
  ],
  diagrams: [
    {
      id: "process-privileges", partId: "payload-architecture", figLabel: "Process context",
      title: "Account creation under two privilege levels", summary: "", keyPoints: [],
      imageSrc: "/media/notes/security/metasploit/framework/process-privileges.svg",
      swapPath: "public/media/notes/security/metasploit/framework/process-privileges.svg",
      alt: "The same request to create a local account is denied to a standard user without account-management rights. An elevated administrator can create it if policy permits."
    },
    {
      id: "bind-vs-reverse-shell",
      figLabel: "Shell direction",
      partId: "payload-types",
      title: "Bind shell and reverse shell connection direction",
      summary:
        "The attacker stays left in blue and the target stays right in gold; only the listener and connection direction change.",
      keyPoints: [],
      imageSrc: "/media/notes/security/metasploit/framework/bind-vs-reverse-shell.webp",
      swapPath: "public/media/notes/security/metasploit/framework/bind-vs-reverse-shell.webp",
      alt: "Side-by-side shell paths with the blue attacker fixed on the left and the gold target fixed on the right: bind connects attacker to target, while reverse connects target back to attacker."
    }
  ],
  references: [
    {
      label: "Kali Linux Metasploit setup",
      href: "https://www.kali.org/docs/tools/starting-metasploit-framework-in-kali/",
      detail: "PostgreSQL and msfdb commands for the Kali package."
    },
    {
      label: "Metasploit database support",
      href: "https://docs.metasploit.com/docs/using-metasploit/intermediate/metasploit-database-support.html",
      detail: "Database setup, connection checks, and reset behavior."
    },
    {
      label: "Metasploit console and modules",
      href: "https://docs.metasploit.com/docs/using-metasploit/basics/using-metasploit.html",
      detail: "Module search, selection, and options."
    },
    {
      label: "Metasploit payload types",
      href: "https://docs.metasploit.com/api/Msf/Payload/Type.html",
      detail: "Framework definitions for singles, stages, and stagers."
    },
    {
      label: "Nmap TCP SYN scan",
      href: "https://nmap.org/book/synscan.html",
      detail: "TCP response patterns and port states."
    }
  ],
  parts: [
    {
      id: "fundamentals",
      shortTitle: "Fundamentals",
      title: "Module Types",
      intro: "Run `msfconsole` in the terminal to open the framework. Choose a module by the task it performs.",
      diagramIds: [],
      blocks: [
        {
          type: "comparison-table",
          id: "msf-module-types",
          columns: ["Module type", "Purpose"],
          rows: [
            { cells: ["Auxiliary", "Perform supporting tasks such as service identification."], inspectorId: "module-types" },
            { cells: ["Exploit", "Exercise a vulnerability."] },
            { cells: ["Payload", "Define the action performed on execution."] },
            { cells: ["Post", "Work within an existing session."] },
            { cells: ["Encoder", "Change how payload bytes are represented."] },
            { cells: ["NOP", "Generate no-operation instructions."] },
            { cells: ["Evasion", "Evaluate detection controls."] }
          ]
        }
      ]
    },
    {
      id: "study-navigation",
      shortTitle: "Study Notes",
      title: "Follow the Topic You Are Studying",
      intro: "New to these topics? Each has its own note. For now, focus on understanding the Metasploit Framework itself.",
      diagramIds: [],
      blocks: [{ type: "context-links", links: [
        { label: "Meterpreter Basics", href: "/notes/security/meterpreter/basics/" },
        { label: "Handlers in Meterpreter Basics", href: "/notes/security/meterpreter/basics/#part-handler" },
        { label: "MSFVenom Basics", href: "/notes/security/msfvenom/basics/" },
        { label: "Callback Execution", href: "/notes/security/meterpreter/callback-execution/" },
        { label: "Loader Concepts", href: "/notes/security/meterpreter/loader-analysis/" },
        { label: "Session routing in Pivoting", href: "/notes/security/post-exploitation/pivoting-lateral-movement/#part-session-routing" }
      ] }]
    },
    {
      id: "database",
      shortTitle: "Database",
      title: "Database Initialization",
      intro: "Metasploit uses PostgreSQL to organize hosts, services and vulnerabilities. On Kali Linux, check the service first, initialize the database on first use, then verify the connection from the console.",
      diagramIds: [],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "msf-kali-db-status",
            title: "1. Check the database status",
            environment: "LINUX",
            lines: [
              { kind: "command", text: "sudo systemctl status postgresql" },
              { kind: "command", text: "sudo msfdb status" }
            ]
          }
        },
        {
          type: "comparison-table",
          id: "msf-db-commands",
          title: "2. Manage the database",
          columns: ["Command", "Purpose"],
          rows: [
            { cells: ["sudo systemctl start postgresql", "Start a stopped service."] },
            { cells: ["sudo systemctl enable --now postgresql", "Start now and at boot."] },
            { cells: ["sudo msfdb init", "Set up the database on first use."], inspectorId: "database-initialization" },
            { cells: ["msfconsole", "Launch the console as your regular user."] }
          ]
        },
        {
          type: "terminal",
          terminal: {
            id: "msf-console-db-status",
            title: "3. Verify the connection",
            environment: "MSFCONSOLE",
            lines: [
              { kind: "command", prompt: "msf6 >", text: "db_status" },
              { kind: "output", text: "[*] Connected to msf. Connection type: postgresql." }
            ]
          }
        },
        { type: "paragraph", text: "If the console reports no connection, check the PostgreSQL service and the database connection settings. The `msfdb reinit` command resets the database and can delete existing records." },
        { type: "subheading", text: "What works without a database?" },
        { type: "paragraph", text: "Many modules still run. To save discovered hosts, services and vulnerabilities across sessions, or to organize records into workspaces, connect the database." }
      ]
    },
    {
      id: "workspaces",
      shortTitle: "Workspaces",
      title: "Workspace Management",
      intro: "A workspace is a named collection of database records. Use a separate workspace for each engagement to keep its hosts, services and findings together.",
      diagramIds: [],
      blocks: [
        {
          type: "comparison-table",
          id: "workspace-commands",
          columns: ["Command", "Purpose"],
          rows: [
            { cells: ["workspace", "List the workspaces."] },
            { cells: ["workspace lab01", "Switch to lab01."] },
            { cells: ["workspace -a lab01", "Create lab01 and make it active."] },
            { cells: ["workspace -d lab01", "Delete lab01 and its associated records."] }
          ]
        },
        {
          type: "terminal",
          terminal: {
            id: "msf-workspace-basics",
            title: "List available workspaces",
            environment: "MSFCONSOLE",
            lines: [
              { kind: "command", prompt: "msf6 >", text: "workspace" },
              { kind: "output", text: "  default" },
              { kind: "output", text: "* lab01" },
              { kind: "output", text: "  lab02" }
            ]
          }
        },
        { type: "paragraph", text: "The asterisk marks the active workspace. New records go into `lab01` in this example." }
      ]
    },
    {
      id: "nmap-integration",
      shortTitle: "Nmap Integration",
      title: "Nmap Integration",
      intro: "Nmap results saved in the active workspace can be filtered and reused without repeating a scan.",
      diagramIds: [],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "msf-import-nmap",
            title: "Import an existing Nmap XML report",
            environment: "MSFCONSOLE",
            lines: [{ kind: "command", prompt: "msf6 >", text: "db_import scan.xml" }]
          }
        },
        { type: "paragraph", text: "For scans started inside the console, `db_nmap` saves supported results directly to the active workspace. Both methods populate the same records." },
        {
          type: "comparison-table",
          id: "msf-db-query-commands",
          title: "Read the stored results",
          columns: ["Command", "Purpose"],
          rows: [
            { cells: ["hosts", "List discovered hosts."] },
            { cells: ["services", "List recorded ports and services."] },
            { cells: ["services -p 445", "Show service records for port 445."] },
            { cells: ["services -S http", "Search service records for HTTP."] },
            { cells: ["vulns", "List recorded vulnerabilities."] }
          ]
        }
      ]
    },
    {
      id: "console-commands",
      shortTitle: "Console Commands",
      title: "Essential Console Commands",
      intro: "These commands let you navigate the console, search for modules, configure their options and execute them.",
      diagramIds: [],
      blocks: [
        {
          type: "comparison-table",
          id: "msf-console-commands",
          columns: ["Command", "Purpose"],
          rows: [
            { cells: ["help / ?", "List available commands."] },
            { cells: ["banner", "Display the Metasploit banner."] },
            { cells: ["search type:auxiliary name:ssh", "Find auxiliary modules by type and name."] },
            { cells: ["use <module>", "Select by path or by index in the current results."] },
            { cells: ["info", "Read details and references for the selected module."] },
            { cells: ["show options / show advanced", "Review standard and advanced settings."] },
            { cells: ["show missing", "List required options that are still unset. An empty list does not confirm that the configured target or port is correct."] },
            { cells: ["show payloads", "List compatible payloads where supported."] },
            { cells: ["set OPTION VALUE / unset OPTION", "Set or clear an option."] },
            { cells: ["check", "Run the module's check if supported."] },
            { cells: ["run", "Execute the selected module."] },
            { cells: ["back", "Leave the current module."] }
          ]
        }
      ]
    },
    {
      id: "module-options",
      shortTitle: "Module Options",
      title: "Common Module Options",
      intro: "Each module defines its own required and optional fields. Use `show options` to see which fields the selected module supports.",
      diagramIds: [],
      blocks: [
        {
          type: "settings-table",
          id: "msf-common-options",
          settingLabel: "Option",
          actionLabel: "Extra information",
          rows: [
            { setting: "LHOST", summary: "Local-side IP address.", inspectorId: "lhost" },
            { setting: "LPORT", summary: "Local callback or listener port.", inspectorId: "lport" },
            { setting: "RHOST", summary: "IP address or hostname of a single remote host.", inspectorId: "rhost" },
            { setting: "RHOSTS", summary: "Remote address, list, or range accepted by a scanner.", inspectorId: "rhosts" },
            { setting: "RPORT", summary: "Remote service port.", inspectorId: "rport" },
            { setting: "PORTS", summary: "Port list or range for a scanner.", inspectorId: "ports" },
            { setting: "THREADS", summary: "Number of scanning tasks that can run concurrently.", inspectorId: "threads" }
          ]
        }
      ]
    },
    {
      id: "payload-types",
      shortTitle: "Payload Types",
      title: "Staged and Stageless Payloads",
      intro: "Staged and stageless describe how a payload is delivered.",
      diagramIds: ["bind-vs-reverse-shell"],
      blocks: [
        { type: "subheading", text: "1. Staged payload" },
        { type: "paragraph", text: "A small first component, the stager, loads the stage. The stage contains the main functionality. This keeps the initial delivery small, but an interrupted second transfer can prevent the stage from loading." },
        { type: "payload-figure", variant: "staged", description: "Source to target, in two transfers: first the stager, then the stage." },
        { type: "subheading", text: "2. Stageless payload" },
        { type: "paragraph", text: "The complete payload arrives in one unit. The first delivery is usually larger, and initialization needs no second transfer." },
        { type: "payload-figure", variant: "stageless", description: "Source to target, in a single transfer containing the complete payload." },
        { type: "subheading", text: "3. Read the name" },
        { type: "paragraph", text: "In many Metasploit names, a slash separates the stage and stager. A related stageless name often joins the function and transport with an underscore. Read the components from left to right." },
        { type: "payload-figure", variant: "names", description: "Common naming patterns: staged, platform/stage/stager. Stageless, platform/function_transport." },
        {
          type: "comparison-table",
          id: "msf-payload-name-components",
          columns: ["Component", "What it identifies", "Examples"],
          rows: [
            { cells: ["Platform", "Operating system", "Windows, Linux"] },
            { cells: ["Architecture", "Processor family, when specified", "x86, x64, ARM"] },
            { cells: ["Stage", "Main functionality", "Shell, Meterpreter"] },
            { cells: ["Stager", "Component that loads the stage", "Reverse TCP stager"] },
            { cells: ["Transport", "Communication mechanism", "TCP, HTTP, HTTPS"] }
          ]
        },
        { type: "subheading", text: "Shell or Meterpreter?" },
        { type: "paragraph", text: "A shell provides the operating system's command line. Meterpreter provides its own commands and communication protocol." },
        { type: "subheading", id: "part-bind-reverse-shells", text: "Bind and reverse shells" },
        {
          type: "diagram-embed",
          diagramIds: ["bind-vs-reverse-shell"],
          layout: "single",
          disableZoom: true,
          hideSummary: true
        },
        {
          type: "comparison-table",
          id: "msf-payload-distinctions",
          columns: ["Terms", "Question they answer"],
          rows: [
            { cells: ["Reverse / Bind", "Which side initiates the connection?"] },
            { cells: ["TCP / HTTP / HTTPS", "Which communication protocol is used?"] },
            { cells: ["Shell / Meterpreter", "What interface is provided?"] },
            { cells: ["Staged / Stageless", "How is the payload delivered?"] }
          ]
        }
      ]
    },
    {
      id: "port-scanning",
      shortTitle: "Port Scanning",
      title: "Port Scanning",
      intro: "Port scanning identifies open, closed and filtered ports. An open port indicates that a service is listening.",
      diagramIds: [],
      blocks: [
        { type: "subheading", text: "Example: TCP SYN port scanning" },
        { type: "paragraph", text: "Metasploit's auxiliary SYN scanner uses the same half-open technique as Nmap. It reads the response to a SYN probe without completing the TCP three-way handshake." },
        { type: "terminal", terminal: {
          id: "console-port-scan", environment: "MSFCONSOLE", title: "Check the local web service from msfconsole",
          lines: [
            { kind: "command", prompt: "msf6 >", text: "db_nmap -sT -p 80,443 127.0.0.1" },
            { kind: "command", prompt: "msf6 >", text: "services 127.0.0.1" }
          ] } },
        { type: "paragraph", text: "This example uses a TCP connect scan of two ports on the console machine. With the database connected, `services` displays its stored service records." },
        { type: "context-links", links: [{ label: "Nmap: the handshake and SYN scan results", href: "/notes/security/footprinting/nmap/#part-tcp-scans" }] }
      ]
    },
    {
      id: "service-enumeration",
      shortTitle: "Service Enumeration",
      title: "Service Enumeration",
      intro: "Auxiliary modules can also identify services running on open ports. A version scanner queries a service for its software version, banner or protocol details.",
      diagramIds: [],
      blocks: [
        {
          type: "comparison-table",
          id: "msf-service-scanners",
          title: "Common Service Version Scanners",
          columns: ["Protocol", "Auxiliary module"],
          compactFirstColumn: true,
          actionLabel: "Extra information",
          rows: [
            { cells: ["SMB", "`auxiliary/scanner/smb/smb_version`"], inspectorId: "service-smb" },
            { cells: ["SSH", "`auxiliary/scanner/ssh/ssh_version`"], inspectorId: "service-ssh" },
            { cells: ["FTP", "`auxiliary/scanner/ftp/ftp_version`"], inspectorId: "service-ftp" },
            { cells: ["SMTP", "`auxiliary/scanner/smtp/smtp_version`"], inspectorId: "service-smtp" },
            { cells: ["IMAP", "`auxiliary/scanner/imap/imap_version`"], inspectorId: "service-imap" },
            { cells: ["POP3", "`auxiliary/scanner/pop3/pop3_version`"], inspectorId: "service-pop3" },
            { cells: ["HTTP", "`auxiliary/scanner/http/http_version`"], inspectorId: "service-http" }
          ]
        }
      ]
    },
    {
      id: "exploitation-jobs-sessions",
      shortTitle: "Jobs and Sessions",
      title: "Exploitation, Jobs and Sessions",
      intro: "A module can run in the foreground or as a background job. A session is a separate interaction channel, such as a shell or Meterpreter.",
      diagramIds: [],
      blocks: [
        {
          type: "comparison-table",
          id: "msf-execution-state",
          columns: ["Console term", "Meaning"],
          rows: [
            { cells: ["exploit", "Foreground execution. The console waits for the module to finish."] },
            { cells: ["exploit -j", "A background job. The console can accept other commands while the job runs."] },
            { cells: ["Session", "The framework has an established connection to a remote system."] }
          ]
        },
        { type: "subheading", text: "Jobs and sessions management" },
        {
          type: "comparison-table",
          id: "msf-jobs-sessions",
          columns: ["Command", "Purpose"],
          rows: [
            { cells: ["jobs", "List background jobs."] },
            { cells: ["sessions", "List established sessions."] },
            { cells: ["sessions -i <ID>", "Select an established session by its session ID."] },
            { cells: ["background", "Leave the Meterpreter prompt and keep the session open."] }
          ]
        },
        { type: "paragraph", text: "Job IDs and session IDs are independent. A job can be running even when the sessions list is empty." }
      ]
    },
    {
      id: "meterpreter-payloads",
      shortTitle: "Meterpreter basics",
      title: "Meterpreter Session Basics",
      intro: "An established Meterpreter session has its own prompt and command set.",
      diagramIds: [],
      blocks: [
        {
          type: "comparison-table",
          id: "msf-meterpreter-commands",
          columns: ["Command", "Purpose"],
          rows: [
            { cells: ["sysinfo", "Display system information."] },
            { cells: ["shell", "Open the operating system's command shell."] },
            { cells: ["help or ?", "List the available Meterpreter commands."] },
            { cells: ["background", "Return to the framework console while the session stays open."] }
          ]
        },
        { type: "context-links", links: [{ label: "Read Meterpreter Basics", href: "/notes/security/meterpreter/basics/" }] }
      ]
    },
    {
      id: "payload-architecture",
      shortTitle: "Architecture and privileges",
      title: "Payload Architecture and Privileges",
      intro: "", diagramIds: ["process-privileges"],
      blocks: [
        { type: "subheading", text: "Payload architecture" },
        { type: "comparison-table", id: "payload-architecture-types", columns: ["Architecture", "Description"],
          rows: [{ cells: ["x86", "32-bit architecture."] }, { cells: ["x64", "64-bit architecture."] }] },
        { type: "paragraph", text: "A 64-bit operating system may also support 32-bit processes. The operating system and the process can therefore have different architectures." },
        { type: "subheading", text: "Payload functionality" },
        { type: "paragraph", text: "Some payloads establish an interactive session. Others perform a single action and finish." },
        { type: "comparison-table", id: "msf-payload-functions", columns: ["Payload", "Functionality"],
          rows: [
            { cells: ["windows/meterpreter/reverse_tcp", "Interactive Meterpreter session over a reverse TCP connection."] },
            { cells: ["windows/exec", "A predefined command in an x86 process."] },
            { cells: ["windows/x64/exec", "A predefined command in an x64 process."] },
            { cells: ["windows/adduser", "Account creation, subject to the permissions of the process."] }
          ] },
        { type: "subheading", text: "Payload privileges" },
        { type: "paragraph", text: "A payload runs with the permissions of its user or process. Successful execution alone does not grant administrative privileges." },
        { type: "diagram-embed", diagramIds: ["process-privileges"], disableZoom: true, hideSummary: true }
      ]
    },
    {
      id: "post-exploitation-extensions",
      shortTitle: "Post-exploitation",
      title: "Post-Exploitation with Metasploit",
      intro: "", diagramIds: [],
      blocks: [
        { type: "context-links", links: [{ label: "Read Post-Exploitation with Metasploit", href: "/notes/security/post-exploitation/metasploit/" }] }
      ]
    },
    {
      id: "exploit-no-session",
      shortTitle: "No session",
      title: "Exploit Completed but No Session",
      intro: "A completion message does not prove that payload execution or session creation succeeded.",
      diagramIds: [],
      blocks: [
        { type: "paragraph", text: "Read the saved Wireshark capture in timestamp order alongside the console output. Record the last exchange the capture actually shows. If the transcript ends without a session, record that outcome as unconfirmed access." },
        { type: "paragraph", text: "A local Kali firewall can affect the traffic you see. A matching firewall log entry is evidence of a block. Silence in the capture alone does not identify the cause." }
      ]
    },
    {
      id: "exploit-selection-checklist",
      shortTitle: "Choose Exploit",
      title: "Must Memorize: Choose the Exploit",
      intro: "Before selecting a module, match the target platform and architecture, confirm the product or service and exact version, identify required access and configuration, then read the module rank, side effects, and recovery notes.",
      diagramIds: [],
      blocks: [
        {
          type: "callout",
          tone: "warn",
          title: "A version match is not proof",
          body: [
            "A banner or version match is evidence to investigate. It does not prove that the target is exploitable, that the module is safe, or that a session will be created."
          ]
        }
      ]
    },
    {
      id: "directories",
      shortTitle: "Directories",
      title: "Metasploit Directory Structure",
      intro: "Installation paths vary by distribution and installer.",
      diagramIds: [],
      blocks: [
        {
          type: "comparison-table",
          id: "msf-kali-paths",
          columns: ["Path", "Contents"],
          rows: [
            { cells: ["/usr/share/metasploit-framework/modules/", "Built-in module directories."] },
            { cells: ["/usr/share/metasploit-framework/data/wordlists/", "Framework-provided wordlists."] },
            { cells: ["/usr/share/wordlists/", "Distribution-provided wordlists, if installed."] },
            { cells: ["~/.msf4/", "User settings and data."] }
          ]
        },
        {
          type: "code-sample",
          lines: [
            "/usr/share/metasploit-framework/",
            "├── modules/",
            "│   ├── auxiliary/",
            "│   ├── exploits/",
            "│   ├── payloads/",
            "│   ├── encoders/",
            "│   ├── post/",
            "│   ├── nops/",
            "│   └── evasion/",
            "├── data/",
            "│   └── wordlists/",
            "├── plugins/",
            "└── tools/"
          ]
        }
      ]
    },
    {
      id: "private-modules",
      shortTitle: "External Modules",
      title: "External Modules",
      intro: "An external module extends the framework with functionality outside its built-in library. It might be a module your team maintains or one published by a third party.",
      diagramIds: [],
      blocks: [
        { type: "paragraph", text: "External modules run with the privileges of the console user. Before trusting one, review its source, confirm who maintains it and check which framework versions it supports." },
        { type: "context-links", links: [{ label: "How to interpret a SearchSploit result", href: "/notes/security/vulnerability-management/understanding-cve/#part-research-sources" }] }
      ]
    }
  ],
  inspectors: {
    "service-smb": {
      id: "service-smb",
      label: "SMB",
      category: "Concept",
      anchorSectionId: "service-enumeration",
      shortDefinition: "Dialect, operating system and domain.",
      details: ["An SMB response may identify supported dialects and disclose an OS or domain. Compare the reported dialects with your approved protocol versions."]
    },
    "service-ssh": {
      id: "service-ssh",
      label: "SSH",
      category: "Concept",
      anchorSectionId: "service-enumeration",
      shortDefinition: "Protocol version and cryptography.",
      details: ["The identification string gives the SSH version. Key exchange and authentication negotiation can separately reveal algorithms and methods such as public key or password."]
    },
    "service-ftp": {
      id: "service-ftp",
      label: "FTP",
      category: "Concept",
      anchorSectionId: "service-enumeration",
      shortDefinition: "Anonymous access and TLS.",
      details: ["A greeting may identify the server. Anonymous login and TLS support require separate checks. Use their results to assess file exposure and cleartext transfers."]
    },
    "service-smtp": {
      id: "service-smtp",
      label: "SMTP",
      category: "Concept",
      anchorSectionId: "service-enumeration",
      shortDefinition: "Authentication and STARTTLS.",
      details: ["Advertised SMTP capabilities can include STARTTLS and authentication mechanisms such as LOGIN or PLAIN. A banner alone cannot confirm whether TLS is required."]
    },
    "service-imap": {
      id: "service-imap",
      label: "IMAP",
      category: "Concept",
      anchorSectionId: "service-enumeration",
      shortDefinition: "Mailbox capabilities and authentication.",
      details: ["Capability responses can describe mailbox features, TLS and authentication mechanisms, including OAuth. These settings help assess how mailbox access is protected."]
    },
    "service-pop3": {
      id: "service-pop3",
      label: "POP3",
      category: "Concept",
      anchorSectionId: "service-enumeration",
      shortDefinition: "Authentication and transport security.",
      details: ["Server responses can report authentication methods such as USER/PASS or APOP. Check TLS separately when assessing protection for credentials and retrieved mail."]
    },
    "service-http": {
      id: "service-http",
      label: "HTTP",
      category: "Concept",
      anchorSectionId: "service-enumeration",
      shortDefinition: "Server headers and methods.",
      details: ["Headers may name Apache or Nginx. Advertised methods can include GET, POST, PUT or DELETE. Whether a user can perform a particular action depends on access controls."]
    },
    "module-types": {
      id: "module-types",
      label: "Module types",
      category: "Concept",
      anchorSectionId: "fundamentals",
      shortDefinition: "A module packages one kind of task in the framework.",
      details: [
        "Use `search type:auxiliary` to narrow the catalog to supporting modules such as version scanners.",
        "Encoders change how bytes are represented. Encoding is not encryption and does not guarantee detection bypass.",
        "Post modules need an established session."
      ]
    },
    "database-initialization": {
      id: "database-initialization",
      label: "Database initialization",
      category: "Command",
      anchorSectionId: "database",
      shortDefinition: "`msfdb init` creates the PostgreSQL user, database schema and connection configuration.",
      details: [
        "On the Kali package, check the PostgreSQL service and `sudo msfdb status`. Start the service if it is stopped and initialize only if the database has never been configured.",
        "`sudo systemctl enable postgresql` schedules the service for startup at boot. The `--now` flag starts it immediately as well.",
        "If `db_status` shows no connection, inspect the running service and the connection configuration for your console user."
      ],
      securityNote: "`msfdb reinit` can remove existing database records. Back up records you need before resetting the database."
    },
    lhost: {
      id: "lhost",
      label: "LHOST",
      category: "Directive",
      anchorSectionId: "module-options",
      shortDefinition: "The local-side address used by modules that expose this field.",
      details: ["For a callback, the remote system needs a route to the address. A loopback address is local to its own host."]
    },
    lport: {
      id: "lport",
      label: "LPORT",
      category: "Directive",
      anchorSectionId: "module-options",
      shortDefinition: "The local-side port a module uses for a listener or callback, where applicable.",
      details: ["Review the option description with `show options`. A local listener can fail to bind if the port is already in use."]
    },
    rhost: {
      id: "rhost",
      label: "RHOST",
      category: "Directive",
      anchorSectionId: "module-options",
      shortDefinition: "The remote host when the module exposes a singular host field.",
      details: ["Check `show options` to see whether the module declares `RHOST` or `RHOSTS`."]
    },
    rhosts: {
      id: "rhosts",
      label: "RHOSTS",
      category: "Directive",
      anchorSectionId: "module-options",
      shortDefinition: "The remote target or set of targets accepted by the selected module.",
      details: ["Depending on the module, this field can represent one address, several addresses or a range."]
    },
    rport: {
      id: "rport",
      label: "RPORT",
      category: "Directive",
      anchorSectionId: "module-options",
      shortDefinition: "The port on the remote host where the module expects a service.",
      details: ["A service can use a different port from its registered default."]
    },
    ports: {
      id: "ports",
      label: "PORTS",
      category: "Directive",
      anchorSectionId: "module-options",
      shortDefinition: "The set of ports probed by a port scanner.",
      details: ["A port list contains individual numbers. A range includes the ports between its two endpoints."]
    },
    threads: {
      id: "threads",
      label: "THREADS",
      category: "Directive",
      anchorSectionId: "module-options",
      shortDefinition: "The number of scanner jobs the module can handle concurrently.",
      details: ["Higher concurrency can increase traffic and load. Use the module default when checking behavior on one lab host."]
    },
  }
};
