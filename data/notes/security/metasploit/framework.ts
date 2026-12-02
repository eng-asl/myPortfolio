import type { SecurityNoteEntry } from "@/types/security-notes";

export const metasploitNote: SecurityNoteEntry = {
  slug: "framework",
  folderSlug: "metasploit",
  folderTitle: "Metasploit",
  title: "Metasploit Framework Quick Reference",
  summary:
    "A quick reference for msfconsole, workspaces, enumeration, jobs, sessions, shell direction, Meterpreter extensions, and failed-session diagnosis in authorized labs.",
  publishedAt: "2026-12-01",
  updatedAt: "2026-12-02",
  difficulty: "Toolkit",
  readingTime: 14,
  tags: ["Security", "Metasploit", "PostgreSQL", "Nmap", "Enumeration", "Meterpreter", "Sessions"],
  protocolBadge: "Security Toolkit",
  ports: "Module-specific ports",
  daemon: "PostgreSQL (optional database)",
  authorAttributionNote:
    "The examples use host 192.168.56.101 on the private 192.168.56.0/24 subnet to illustrate an isolated lab.",
  quickFacts: [
    { label: "Console", value: "msfconsole" },
    { label: "Storage", value: "PostgreSQL and workspaces.", inspectorId: "database-initialization" },
    { label: "Discovery", value: "Nmap imports and auxiliary scanners.", inspectorId: "service-modules" }
  ],
  diagrams: [
    {
      id: "metasploit-workflow",
      figLabel: "Workflow",
      partId: "fundamentals",
      title: "Metasploit study and lab workflow",
      summary: "Organize findings, discover services, select and validate a module, execute it in scope, then document the result.",
      keyPoints: [],
      imageSrc: "/media/notes/security/metasploit/framework/metasploit-workflow.webp",
      panoramic: true,
      swapPath: "public/media/notes/security/metasploit/framework/metasploit-workflow.webp",
      alt: "Metasploit workflow from database and workspace setup through discovery, module selection, configuration, checking, execution, and documentation."
    },
    {
      id: "bind-vs-reverse-shell",
      figLabel: "Shell direction",
      partId: "bind-reverse-shells",
      title: "Bind shell and reverse shell connection direction",
      summary:
        "The attacker stays left in blue and the target stays right in gold; only the listener and connection direction change.",
      keyPoints: [],
      imageSrc: "/media/notes/security/metasploit/framework/bind-vs-reverse-shell.webp",
      panoramic: true,
      swapPath: "public/media/notes/security/metasploit/framework/bind-vs-reverse-shell.webp",
      alt: "Side-by-side shell paths with the blue attacker fixed on the left and the gold target fixed on the right: bind connects attacker to target, while reverse connects target back to attacker."
    },
    {
      id: "exploit-session-outcome",
      figLabel: "Session outcome",
      partId: "exploit-no-session",
      title: "Exploit attempt and session result",
      summary:
        "A handler and service connection can succeed even when the trigger, payload, callback, or session remains unconfirmed.",
      keyPoints: [],
      imageSrc: "/media/notes/security/metasploit/framework/exploit-session-outcome.webp",
      panoramic: true,
      swapPath: "public/media/notes/security/metasploit/framework/exploit-session-outcome.webp",
      alt: "Metasploit attempt flow from handler and SMB connection through fingerprint, trigger, payload, callback, and a failed session result."
    },
    {
      id: "exploit-selection-checklist",
      figLabel: "Exploit checklist",
      partId: "exploit-selection-checklist",
      title: "Must memorize: exploit selection checklist",
      summary: "Check platform and architecture, service and exact version, required access and configuration, then module rank and side effects.",
      keyPoints: [],
      imageSrc: "/media/notes/security/metasploit/framework/exploit-selection-checklist.webp",
      swapPath: "public/media/notes/security/metasploit/framework/exploit-selection-checklist.webp",
      alt: "Four-card Metasploit exploit-selection checklist covering platform and architecture, target service and exact version, required access and configuration, and module rank, side effects, and recovery."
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
      title: "Metasploit Fundamentals",
      takeaway: "Start in `msfconsole` and choose a module by the job it performs.",
      intro: "Metasploit Framework is an open-source, modular penetration-testing toolkit. Its primary interface is `msfconsole`.",
      diagramIds: ["metasploit-workflow"],
      blocks: [
        {
          type: "callout",
          tone: "warn",
          title: "Authorized labs and CTFs only",
          body: [
            "`192.168.56.101` and `192.168.56.0/24` are isolated practice-network examples. Use only targets within your assigned lab scope."
          ]
        },
        { type: "diagram-embed", diagramIds: ["metasploit-workflow"], layout: "single" },
        {
          type: "comparison-table",
          id: "msf-module-types",
          columns: ["Module type", "Purpose"],
          rows: [
            { cells: ["Auxiliary", "Scan, enumerate, or perform other supporting tests."], inspectorId: "module-types" },
            { cells: ["Payload", "Perform an action when executed."] },
            { cells: ["Encoder", "Transform payload bytes to meet byte constraints."] },
            { cells: ["Exploit", "Exercise a vulnerability."] },
            { cells: ["Post", "Work through an existing session."] },
            { cells: ["Evasion", "Test security detection controls."] },
            { cells: ["NOP", "Generate no-operation instructions."] }
          ]
        }
      ]
    },
    {
      id: "study-navigation",
      shortTitle: "Study Notes",
      title: "Follow the Topic You Are Studying",
      takeaway: "Use the dedicated notes for session basics, receivers, generation options, and source-analysis concepts.",
      intro: "Keep framework navigation here and open the detailed subject when you need it.",
      diagramIds: [],
      blocks: [{ type: "context-links", links: [
        { label: "Meterpreter Basics", href: "/notes/security/meterpreter/basics/" },
        { label: "Callbacks & Handlers", href: "/notes/security/meterpreter/callbacks-handlers/" },
        { label: "MSFVenom Basics", href: "/notes/security/msfvenom/basics/" },
        { label: "Callback Execution", href: "/notes/security/meterpreter/callback-execution/" },
        { label: "Loader Concepts", href: "/notes/security/meterpreter/loader-analysis/" },
        { label: "Session routing in Pivoting", href: "/notes/security/post-exploitation/pivoting-lateral-movement/#part-session-routing" }
      ] }]
    },
    {
      id: "private-modules",
      shortTitle: "External Modules",
      title: "Private Modules and Historical Examples",
      takeaway: "Load trusted modules with the expected directory structure; verify the exact target environment.",
      intro: "A module from an external source runs with your console user's access. Read it before loading it.",
      diagramIds: [],
      blocks: [
        { type: "terminal", terminal: { id: "private-module-path", title: "Load a reviewed local module directory", environment: "MSFCONSOLE", lines: [
          { kind: "command", text: "loadpath /home/kali/study/modules" }, { kind: "command", text: "reload_all" }
        ] } },
        { type: "paragraph", text: "The directory should contain module-type subdirectories such as exploits or auxiliary with the required categories beneath them. Loading an arbitrary exploit file does not turn it into a valid Framework module or prove it is a zero-day." },
        { type: "callout", tone: "info", title: "Aurora is a historical compatibility example", body: ["exploit/windows/browser/ms10_002_aurora belongs to an old Internet Explorer vulnerability context. A Windows XP course demonstration is not a claim that a clicked link creates a session on current Windows or browser versions. Check the module's targets, service packs, browser version, and prerequisites."] },
        { type: "context-links", links: [
          { label: "Rapid7: private modules", href: "https://docs.metasploit.com/docs/using-metasploit/intermediate/running-private-modules.html" },
          { label: "SearchSploit and Metasploit search", href: "/notes/security/vulnerability-management/understanding-cve/#part-research-sources" }
        ] }
      ]
    },
    {
      id: "database",
      shortTitle: "Database",
      title: "Database Initialization",
      takeaway: "Initialize PostgreSQL storage on first use and check the connection with `db_status` in each lab session.",
      intro: "Metasploit can store hosts, services, and vulnerability records in PostgreSQL. Many standalone modules can run without a database.",
      diagramIds: [],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "msf-kali-db-status",
            title: "Check database status on Kali",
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
          columns: ["Command", "When to use it"],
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
            title: "Confirm the PostgreSQL connection",
            environment: "MSFCONSOLE",
            caption: "Look for an active PostgreSQL connection.",
            lines: [{ kind: "command", prompt: "msf6 >", text: "db_status" }]
          }
        }
      ]
    },
    {
      id: "workspaces",
      shortTitle: "Workspaces",
      title: "Workspace Management",
      takeaway: "Confirm the active workspace before importing records or running a database-backed scan.",
      intro: "A workspace groups database findings by lab or engagement.",
      diagramIds: [],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "msf-workspace-basics",
            title: "Create, select, and list workspaces",
            environment: "MSFCONSOLE",
            lines: [
              { kind: "command", prompt: "msf6 >", text: "workspace -a lab01" },
              { kind: "command", prompt: "msf6 >", text: "workspace lab01" },
              { kind: "command", prompt: "msf6 >", text: "workspace" }
            ]
          }
        },
        { type: "term-chips", chipIds: ["workspace-management"] }
      ]
    },
    {
      id: "nmap-integration",
      shortTitle: "Nmap Integration",
      title: "Nmap Integration",
      takeaway: "Use `db_nmap` or `db_import` to put Nmap findings in the active workspace.",
      intro: "`db_nmap` accepts Nmap flags and imports supported results for later queries.",
      diagramIds: [],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "msf-db-nmap",
            title: "Scan the lab host and query saved results",
            environment: "MSFCONSOLE",
            lines: [
              { kind: "command", prompt: "msf6 >", text: "db_nmap -sV 192.168.56.101" },
              { kind: "command", prompt: "msf6 >", text: "hosts" },
              { kind: "command", prompt: "msf6 >", text: "services" }
            ]
          }
        },
        {
          type: "comparison-table",
          id: "msf-db-query-commands",
          columns: ["Command", "Purpose"],
          rows: [
            { cells: ["services -p 445", "Filter service records by port."] },
            { cells: ["services -S http", "Search stored service records."] },
            { cells: ["vulns", "List recorded vulnerabilities, if any."] },
            { cells: ["db_import scan.xml", "Import an existing Nmap XML report."] }
          ]
        }
      ]
    },
    {
      id: "console-commands",
      shortTitle: "Console Commands",
      title: "Essential Console Commands",
      takeaway: "Read `info`, confirm the target and defaults in `show options`, and check required fields with `show missing`.",
      intro: "Use `search -h` to check supported filters and record the full module path in your notes because result indices can change.",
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
      takeaway: "Use the exact option names shown by the selected module.",
      intro: "Each module exposes its own set of required and optional fields.",
      diagramIds: [],
      blocks: [
        {
          type: "settings-table",
          id: "msf-common-options",
          rows: [
            { setting: "LHOST", summary: "Local or callback address.", inspectorId: "lhost" },
            { setting: "LPORT", summary: "Local callback or listener port.", inspectorId: "lport" },
            { setting: "RHOST", summary: "Remote host for modules that expose it.", inspectorId: "rhost" },
            { setting: "RHOSTS", summary: "Remote address, list, or range accepted by a scanner.", inspectorId: "rhosts" },
            { setting: "RPORT", summary: "Remote service port.", inspectorId: "rport" },
            { setting: "PORTS", summary: "Port list or range for a scanner.", inspectorId: "ports" },
            { setting: "THREADS", summary: "Scanner concurrency.", inspectorId: "threads" }
          ]
        }
      ]
    },
    {
      id: "payload-types",
      shortTitle: "Payload Types",
      title: "Staged and Stageless Payloads",
      takeaway: "A staged payload uses a stager and a stage, while a stageless payload arrives in one piece.",
      intro: "Staged and stageless describe how Metasploit packages the payload.",
      diagramIds: [],
      blocks: [
        {
          type: "comparison-table",
          id: "msf-payload-types",
          columns: ["Type", "Delivery"],
          rows: [
            { cells: ["Staged", "A small stager loads a larger stage."], inspectorId: "staged-payload" },
            { cells: ["Stageless", "A single unit contains the payload."], inspectorId: "stageless-payload" }
          ]
        }
      ]
    },
    {
      id: "directories",
      shortTitle: "Directories",
      title: "Kali Linux Directory Structure",
      takeaway: "Look under `/usr/share/metasploit-framework/` for the Kali system package and `~/.msf4/` for user data.",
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
      id: "port-scanning",
      shortTitle: "Port Scanning",
      title: "TCP SYN Port Scanning",
      takeaway: "A SYN scan infers a TCP port's state from its response to an initial connection request.",
      intro: "Nmap and Metasploit both support half-open SYN probes. Raw-packet scans commonly need elevated privileges.",
      diagramIds: [],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "msf-nmap-syn-example",
            title: "Nmap SYN scan of selected lab ports",
            environment: "LINUX",
            lines: [{ kind: "command", text: "sudo nmap -sS -p 21,22,25,80,445 192.168.56.101" }]
          }
        },
        {
          type: "terminal",
          terminal: {
            id: "msf-auxiliary-syn-example",
            title: "Metasploit SYN scan of the same lab ports",
            environment: "MSFCONSOLE",
            lines: [
              { kind: "command", prompt: "msf6 >", text: "use auxiliary/scanner/portscan/syn" },
              { kind: "command", prompt: "msf6 auxiliary(scanner/portscan/syn) >", text: "set RHOSTS 192.168.56.101" },
              { kind: "command", prompt: "msf6 auxiliary(scanner/portscan/syn) >", text: "set PORTS 21,22,25,80,445" },
              { kind: "command", prompt: "msf6 auxiliary(scanner/portscan/syn) >", text: "show missing" },
              { kind: "command", prompt: "msf6 auxiliary(scanner/portscan/syn) >", text: "run" }
            ]
          }
        },
        { type: "term-chips", chipIds: ["syn-scan"] }
      ]
    },
    {
      id: "service-enumeration",
      shortTitle: "Service Enumeration",
      title: "Service Enumeration",
      takeaway: "Record scanner output as a service observation and verify vulnerability claims separately.",
      intro: "A version scanner can report the service banner or protocol details. SMB may also report a dialect, operating system, or domain.",
      diagramIds: [],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "msf-smb-version-example",
            title: "Identify SMB on the lab host",
            environment: "MSFCONSOLE",
            lines: [
              { kind: "command", prompt: "msf6 >", text: "use auxiliary/scanner/smb/smb_version" },
              { kind: "command", prompt: "msf6 auxiliary(scanner/smb/smb_version) >", text: "set RHOSTS 192.168.56.101" },
              { kind: "command", prompt: "msf6 auxiliary(scanner/smb/smb_version) >", text: "show options" },
              { kind: "command", prompt: "msf6 auxiliary(scanner/smb/smb_version) >", text: "show missing" },
              { kind: "command", prompt: "msf6 auxiliary(scanner/smb/smb_version) >", text: "run" },
              { kind: "command", prompt: "msf6 auxiliary(scanner/smb/smb_version) >", text: "back" }
            ]
          }
        },
        {
          type: "comparison-table",
          id: "msf-service-scanners",
          columns: ["Protocol", "Version scanner"],
          rows: [
            { cells: ["SMB", "`auxiliary/scanner/smb/smb_version`"] },
            { cells: ["SSH", "`auxiliary/scanner/ssh/ssh_version`"] },
            { cells: ["FTP", "`auxiliary/scanner/ftp/ftp_version`"] },
            { cells: ["SMTP", "`auxiliary/scanner/smtp/smtp_version`"] },
            { cells: ["IMAP", "`auxiliary/scanner/imap/imap_version`"] },
            { cells: ["POP3", "`auxiliary/scanner/pop3/pop3_version`"] },
            { cells: ["HTTP", "`auxiliary/scanner/http/http_version`"] }
          ]
        },
        { type: "term-chips", chipIds: ["service-modules"] }
      ]
    },
    {
      id: "quick-recall",
      shortTitle: "Quick Recall",
      title: "Quick Recall",
      takeaway: "Review the workspace, selected scanner, and target options before `run`.",
      intro: "Database-backed discovery and scanner selection in console order.",
      diagramIds: [],
      blocks: [
        {
          type: "code-sample",
          lines: [
            "db_status → workspace → db_nmap → hosts/services",
            "→ search → use → info → show options → set → show missing → run"
          ]
        }
      ]
    },
    {
      id: "exploitation-jobs-sessions",
      shortTitle: "Jobs and Sessions",
      title: "Exploitation Jobs and Sessions",
      takeaway:
        "A background exploit is a job; only a completed connection appears in the sessions list.",
      intro:
        "Separate framework execution state from target access when reading console output.",
      diagramIds: [],
      blocks: [
        {
          type: "callout",
          tone: "warn",
          title: "SMB checkpoint",
          body: [
            "TCP 445 usually carries SMB directly, while TCP 139 carries SMB through the NetBIOS Session Service. An open port proves service reachability, not vulnerability."
          ]
        },
        {
          type: "comparison-table",
          id: "msf-exploit-foreground-background",
          columns: ["Command", "Console behavior"],
          rows: [
            {
              cells: ["`exploit`", "Runs the selected module in the foreground."],
              inspectorId: "exploit-job"
            },
            {
              cells: ["`exploit -j`", "Starts the selected module as a background job and returns the console prompt."],
              inspectorId: "exploit-job"
            }
          ]
        },
        {
          type: "terminal",
          terminal: {
            id: "term-msf-session-basics",
            title: "Inspect and enter a Meterpreter session",
            environment: "MSFCONSOLE",
            caption: "These commands require an established session for the session-specific steps.",
            copyCommand: "sessions\nsessions -i 1\nsysinfo\nshell\n?",
            lines: [
              { kind: "command", prompt: "msf6 >", text: "sessions" },
              { kind: "command", prompt: "msf6 >", text: "sessions -i 1" },
              { kind: "command", prompt: "meterpreter >", text: "sysinfo" },
              { kind: "command", prompt: "meterpreter >", text: "shell" },
              { kind: "command", prompt: "meterpreter >", text: "?" }
            ]
          }
        },
        { type: "term-chips", chipIds: ["exploit-job", "meterpreter-session"] }
      ]
    },
    {
      id: "bind-reverse-shells",
      shortTitle: "Shell Direction",
      title: "Bind and Reverse Shells",
      takeaway:
        "The shell type decides which side listens and which side initiates the TCP connection.",
      intro:
        "Connection direction changes the routing, firewall, and NAT conditions that must be satisfied.",
      diagramIds: ["bind-vs-reverse-shell"],
      blocks: [
        {
          type: "diagram-embed",
          diagramIds: ["bind-vs-reverse-shell"],
          layout: "single"
        },
        {
          type: "comparison-table",
          id: "msf-bind-reverse-comparison",
          columns: ["Shell", "Listener", "Connection", "Common constraint"],
          rows: [
            {
              cells: ["Bind", "Target", "Tester connects to target", "Inbound firewall or NAT rules can block access."],
              inspectorId: "bind-shell"
            },
            {
              cells: ["Reverse", "Tester", "Target connects back", "Routing and egress filtering can block the callback."],
              inspectorId: "reverse-shell"
            }
          ]
        },
        {
          type: "callout",
          tone: "info",
          title: "Why reverse connections are common",
          body: [
            "An authorized tester may choose a reverse connection when the lab target can make an outbound connection but cannot accept a new inbound connection. Success still depends on routing, filtering, listener settings, and payload compatibility."
          ]
        }
      ]
    },
    {
      id: "meterpreter-payloads",
      shortTitle: "Meterpreter",
      title: "Meterpreter and Payload Notes",
      takeaway:
        "Match payload architecture and connection direction to the lab without treating payload selection as proof of access.",
      intro:
        "Payload names describe architecture and behavior, but the current process privileges control what an established session can do.",
      diagramIds: [],
      blocks: [
        {
          type: "comparison-table",
          id: "msf-payload-reference",
          columns: ["Payload", "Study meaning"],
          rows: [
            { cells: ["`windows/meterpreter/reverse_tcp`", "Windows Meterpreter reverse TCP payload."] },
            { cells: ["`windows/exec`", "Runs a predefined command with an x86 payload."] },
            { cells: ["`windows/x64/exec`", "Runs a predefined command with an x64 payload."] },
            {
              cells: ["`payload/windows/adduser`", "Creates a user only when the current privileges and settings permit it."],
              inspectorId: "adduser-privilege-context"
            }
          ]
        },
        {
          type: "callout",
          tone: "warn",
          title: "No automatic privilege escalation",
          body: [
            "An add-user payload runs with the privileges of the current process. Administrative membership depends on the payload settings and the access already available; the payload does not create higher privileges by itself."
          ],
          inspectorIds: ["payload-architecture"]
        }
      ]
    },
    {
      id: "post-exploitation-extensions",
      shortTitle: "Extensions",
      title: "Post-Exploitation Extensions and Windows Credential Stores",
      takeaway:
        "Load extensions only inside an authorized Meterpreter session and treat credential material as sensitive data.",
      intro:
        "Meterpreter extensions add commands to an existing session; they do not create the session.",
      diagramIds: [],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "term-meterpreter-kiwi-reference",
            title: "Load Kiwi and inspect its command list",
            environment: "MSFCONSOLE",
            caption: "Credential commands require explicit authorization and sufficient session privileges.",
            copyCommand: "load kiwi\n?",
            lines: [
              { kind: "command", prompt: "meterpreter >", text: "load kiwi" },
              { kind: "command", prompt: "meterpreter >", text: "?" },
              { kind: "comment", text: "Reference commands: creds_all and lsa_dump_sam" }
            ]
          }
        },
        {
          type: "comparison-table",
          id: "msf-post-extension-reference",
          columns: ["Item", "Purpose"],
          rows: [
            { cells: ["Kiwi", "Meterpreter extension based on Mimikatz for authorized Windows credential inspection."], inspectorId: "kiwi-extension" },
            { cells: ["`creds_all`", "Requests credential material exposed by supported Windows authentication packages."] },
            { cells: ["`lsa_dump_sam`", "Requests local account records and password hashes from SAM when privileges permit it."], inspectorId: "windows-sam" },
            { cells: ["Espia", "Legacy screen-capture extension."], inspectorId: "espia-extension" },
            { cells: ["Stdapi `screenshot`", "Modern standard Meterpreter screenshot command."], inspectorId: "stdapi-screenshot" }
          ]
        },
        {
          type: "callout",
          tone: "alert",
          title: "Sensitive lab data",
          body: [
            "Run credential-related commands only with explicit authorization. Do not store, reuse, or publish extracted credentials or hashes."
          ]
        }
      ]
    },
    {
      id: "exploit-no-session",
      shortTitle: "No Session",
      title: "Exploit Completed but No Session",
      takeaway:
        "Exploit completed means the framework finished the attempt; it does not prove that payload execution or session creation succeeded.",
      intro:
        "Read the output stage by stage and mark only directly observed events as successful.",
      diagramIds: ["exploit-session-outcome"],
      blocks: [
        {
          type: "diagram-embed",
          diagramIds: ["exploit-session-outcome"],
          layout: "single"
        },
        {
          type: "comparison-table",
          id: "msf-no-session-stages",
          columns: ["Stage", "Observed result"],
          rows: [
            { cells: ["Reverse TCP handler on TCP 4444", "Successful"] },
            { cells: ["Connection to target SMB port 445", "Successful"] },
            { cells: ["Windows XP SP3 fingerprint", "Successful"] },
            { cells: ["Vulnerability trigger", "Unconfirmed"] },
            { cells: ["Payload execution", "Unconfirmed"] },
            { cells: ["Reverse TCP callback", "Unconfirmed"] },
            { cells: ["Meterpreter session", "Failed"] }
          ]
        },
        {
          type: "risk-list",
          title: "High-level failure categories",
          items: [
            "The vulnerability trigger did not succeed.",
            "The payload did not match the target architecture or environment.",
            "Routing, egress filtering, or listener settings blocked the callback.",
            "The target service or payload process crashed.",
            "The callback occurred but session initialization failed."
          ],
          footnote: "Verify each observation in the isolated lab. A fingerprint or completed module is not proof of compromise."
        },
        { type: "term-chips", chipIds: ["no-session-diagnosis"] }
      ]
    },
    {
      id: "exploit-selection-checklist",
      shortTitle: "Choose Exploit",
      title: "Must Memorize: Choose the Exploit",
      takeaway: "Compatibility is a chain: platform, version, preconditions, and reliability all need evidence.",
      intro: "Before selecting a module, match the target platform and architecture, confirm the product or service and exact version, identify required access and configuration, then read the module rank, side effects, and recovery notes.",
      diagramIds: ["exploit-selection-checklist"],
      blocks: [
        {
          type: "callout",
          tone: "warn",
          title: "A version match is not proof",
          body: [
            "A banner or version match is evidence to investigate. It does not prove that the target is exploitable, that the module is safe, or that a session will be created."
          ]
        },
        {
          type: "diagram-embed",
          diagramIds: ["exploit-selection-checklist"],
          layout: "single"
        }
      ]
    }
  ],
  inspectors: {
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
      shortDefinition: "`msfdb init` prepares the database and its connection configuration.",
      details: [
        "On the Kali package, check the PostgreSQL service and `sudo msfdb status`. Start the service if it is stopped and initialize only if the database has never been configured.",
        "`sudo systemctl enable postgresql` schedules the service for startup at boot. The `--now` flag starts it immediately as well.",
        "If `db_status` shows no connection, inspect the running service and the connection configuration for your console user."
      ],
      securityNote: "`msfdb reinit` can remove existing database records. Back up records you need before resetting the database."
    },
    "workspace-management": {
      id: "workspace-management",
      label: "Workspace management",
      category: "Command",
      anchorSectionId: "workspaces",
      shortDefinition: "A workspace is a named collection of Metasploit database records.",
      details: [
        "`workspace` marks the active workspace with `*`. Imported hosts and services go to the current workspace.",
        "Use network controls such as a host-only virtual network to isolate the lab."
      ],
      securityNote: "`workspace -d lab01` deletes the workspace and its associated records. Switch away first and confirm you have saved any findings you need."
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
      details: ["A value such as `192.168.56.101` limits the example to one host. A range expands the scope to multiple addresses."]
    },
    rport: {
      id: "rport",
      label: "RPORT",
      category: "Directive",
      anchorSectionId: "module-options",
      shortDefinition: "The port on the remote host where the module expects a service.",
      details: ["Compare the module default with the observed lab service port and check whether the module accepts a different port."]
    },
    ports: {
      id: "ports",
      label: "PORTS",
      category: "Directive",
      anchorSectionId: "module-options",
      shortDefinition: "The set of ports probed by a port scanner.",
      details: ["The SYN scanner accepts a comma-separated selection like `21,22,25,80,445`. Consult `info` for its range syntax."]
    },
    threads: {
      id: "threads",
      label: "THREADS",
      category: "Directive",
      anchorSectionId: "module-options",
      shortDefinition: "The number of scanner jobs the module can handle concurrently.",
      details: ["Higher concurrency can increase traffic and load. Use the module default when checking behavior on one lab host."]
    },
    "staged-payload": {
      id: "staged-payload",
      label: "Staged payload",
      category: "Concept",
      anchorSectionId: "payload-types",
      shortDefinition: "A staged payload consists of an initial stager and a separate stage.",
      details: ["The stager establishes communication and loads the stage. Metasploit commonly separates the stage and stager names with `/`."]
    },
    "stageless-payload": {
      id: "stageless-payload",
      label: "Stageless payload",
      category: "Concept",
      anchorSectionId: "payload-types",
      shortDefinition: "A stageless payload contains its code in a single delivery unit.",
      details: ["Some names use `_` where related staged names use `/`. Confirm the type in the payload information."]
    },
    "syn-scan": {
      id: "syn-scan",
      label: "SYN scan",
      category: "Concept",
      anchorSectionId: "port-scanning",
      shortDefinition: "A half-open TCP probe sends a SYN and reads the response before completing a handshake.",
      details: [
        "SYN-ACK indicates an open port. RST indicates a closed port. Filtering can prevent a response.",
        "Host discovery, retries, and packet filtering can lead to different results across scanners. TCP SYN probes remain visible to network monitors."
      ]
    },
    "service-modules": {
      id: "service-modules",
      label: "Service version modules",
      category: "Concept",
      anchorSectionId: "service-enumeration",
      shortDefinition: "An auxiliary version scanner queries a service for identifiable responses.",
      details: [
        "Use `info` and `show options` to confirm the module's supported ports and TLS modes. A service's encrypted port alone gives no indication that a particular scanner can negotiate its TLS mode.",
        "Record the service, port, observed response, and scan date. Verify observations again if the service has changed."
      ]
    },
    "exploit-job": {
      id: "exploit-job",
      label: "Exploit job",
      category: "Concept",
      anchorSectionId: "exploitation-jobs-sessions",
      shortDefinition: "A background job is framework work that continues while the console remains available.",
      details: ["A job can run without producing a target session. Use `jobs` for jobs and `sessions` for established sessions."]
    },
    "meterpreter-session": {
      id: "meterpreter-session",
      label: "Meterpreter session",
      category: "Concept",
      anchorSectionId: "exploitation-jobs-sessions",
      shortDefinition: "A Meterpreter session is an established interaction channel, not a background job.",
      details: ["Use `sessions -i 1` to enter session 1 after it appears in the sessions list."]
    },
    "bind-shell": {
      id: "bind-shell",
      label: "Bind shell",
      category: "Concept",
      anchorSectionId: "bind-reverse-shells",
      shortDefinition: "The target listens and the tester initiates the connection to it.",
      details: ["The listening target port must be reachable through the lab firewall and network path."]
    },
    "reverse-shell": {
      id: "reverse-shell",
      label: "Reverse shell",
      category: "Concept",
      anchorSectionId: "bind-reverse-shells",
      shortDefinition: "The tester listens and the target initiates the callback.",
      details: ["The target needs a route to the listener and permission to make the outbound connection."]
    },
    "payload-architecture": {
      id: "payload-architecture",
      label: "Payload architecture",
      category: "Concept",
      anchorSectionId: "meterpreter-payloads",
      shortDefinition: "The payload architecture must match the execution environment.",
      details: ["A legacy 32-bit Windows XP lab commonly needs an x86 payload; verify the actual target before selection."]
    },
    "adduser-privilege-context": {
      id: "adduser-privilege-context",
      label: "Add-user privilege context",
      category: "Risk",
      anchorSectionId: "meterpreter-payloads",
      shortDefinition: "User creation inherits the privileges already available to the current process.",
      details: ["Creating an account does not elevate the session by itself."],
      securityNote: "Account changes alter the target. Use only a disposable authorized VM and remove test accounts after the exercise."
    },
    "kiwi-extension": {
      id: "kiwi-extension",
      label: "Kiwi",
      category: "Risk",
      anchorSectionId: "post-exploitation-extensions",
      shortDefinition: "Kiwi is a Meterpreter extension based on Mimikatz for Windows credential inspection.",
      details: ["Load it only from an established Meterpreter session and use `?` to view available commands."],
      securityNote: "Credential material is sensitive. Use only explicit lab authorization and do not retain extracted values."
    },
    "windows-sam": {
      id: "windows-sam",
      label: "Windows SAM",
      category: "Concept",
      anchorSectionId: "post-exploitation-extensions",
      shortDefinition: "SAM stores local Windows account records and password hashes, not plaintext passwords.",
      details: [
        "The protected file is commonly located at `C:\\Windows\\System32\\config\\SAM`.",
        "Active Directory domain account data is stored primarily in `NTDS.dit` on a domain controller."
      ],
      securityNote: "Do not publish, reuse, or retain hashes obtained during an authorized exercise."
    },
    "espia-extension": {
      id: "espia-extension",
      label: "Espia",
      category: "Concept",
      anchorSectionId: "post-exploitation-extensions",
      shortDefinition: "Espia is a legacy Meterpreter screen-capture extension.",
      details: ["Its historical command is `screengrab`; modern sessions normally use Stdapi instead."]
    },
    "stdapi-screenshot": {
      id: "stdapi-screenshot",
      label: "Stdapi screenshot",
      category: "Command",
      anchorSectionId: "post-exploitation-extensions",
      shortDefinition: "Stdapi supplies the standard Meterpreter `screenshot` command.",
      details: ["Loading Espia is usually unnecessary for modern Meterpreter screen capture."]
    },
    "no-session-diagnosis": {
      id: "no-session-diagnosis",
      label: "No-session diagnosis",
      category: "Concept",
      anchorSectionId: "exploit-no-session",
      shortDefinition: "A completed attempt can stop before payload execution, callback, or session initialization.",
      details: ["Separate observed successes from unconfirmed stages before changing the lab configuration."]
    }
  }
};
