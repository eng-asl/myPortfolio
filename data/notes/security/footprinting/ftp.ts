import type { SecurityNoteEntry } from "@/types/security-notes";

export const ftpNote: SecurityNoteEntry = {
  slug: "ftp",
  folderSlug: "footprinting",
  folderTitle: "Footprinting",
  title: "FTP Footprinting",
  summary:
    "Essential FTP fundamentals, Linux server configuration with vsFTPd, and practical footprinting and enumeration techniques.",
  publishedAt: "2026-11-27",
  updatedAt: "2026-12-01",
  difficulty: "Core Service",
  readingTime: 6,
  tags: ["Security", "Footprinting", "FTP", "vsFTPd", "Linux", "Enumeration"],
  protocolBadge: "TCP/IP Application Layer",
  ports: "TCP 21 (Control), TCP 20 / PASV (Data)",
  daemon: "vsFTPd (/etc/vsftpd.conf)",
  overviewSheetImage: "/media/notes/security/footprinting/ftp/ftp-overview-full.svg",
  authorAttributionNote:
    "Authorized lab command examples reference Hack The Box Academy host 10.129.14.136.",
  references: [
    {
      label: "RFC 959: File Transfer Protocol",
      href: "https://datatracker.ietf.org/doc/html/rfc959",
      detail: "Protocol specification for Control and Data Connections."
    },
    {
      label: "vsFTPd Project",
      href: "https://security.appspot.com/vsftpd.html",
      detail: "Upstream Linux daemon overview and security architecture."
    },
    {
      label: "vsftpd.conf(5) Manual",
      href: "https://security.appspot.com/vsftpd/vsftpd_conf.html",
      detail: "Authoritative directive reference."
    },
    {
      label: "Nmap Scripting Engine (NSE)",
      href: "https://nmap.org/book/nse.html",
      detail: "FTP discovery and enumeration script documentation."
    },
    {
      label: "OpenSSL s_client Manual",
      href: "https://docs.openssl.org/master/man1/openssl-s_client/",
      detail: "STARTTLS inspection for FTPS control channels."
    },
    {
      label: "Hack The Box Academy (Footprinting)",
      href: "https://academy.hackthebox.com/",
      detail: "Learning resource referenced for authorized lab examples on 10.129.14.136."
    }
  ],
  quickFacts: [
    {
      label: "Channels",
      value: "Control Channel (TCP 21) and separate Data Channel.",
      inspectorId: "control-channel"
    },
    {
      label: "Daemon",
      value: "vsFTPd configured in /etc/vsftpd.conf.",
      inspectorId: "vsftpd-setup"
    },
    {
      label: "Transport",
      value: "Plain-text FTP vs FTPS (TLS) vs SFTP (SSH).",
      inspectorId: "transport-security"
    },
    {
      label: "Enumeration",
      value: "220 banners, anonymous access, NSE scripts, and STARTTLS certs.",
      inspectorId: "nmap-full-results"
    }
  ],
  diagrams: [
    {
     "id": "ftp-modes-overview",
     "figLabel": "Visual guide",
     "partId": "active-and-passive-ftp",
     "title": "Active and passive FTP at a glance",
     "summary": "The client opens control in both modes. Active FTP opens data from the server; passive FTP opens data from the client.",
     "keyPoints": [
       "The client opens control in both modes. Active FTP opens data from the server; passive FTP opens data from the client."
     ],
     "imageSrc": "/media/notes/security/footprinting/ftp/ftp-modes-overview.svg",
     "mobileImageSrc": "/media/notes/security/footprinting/ftp/ftp-modes-overview-mobile.svg",
     "swapPath": "public/media/notes/security/footprinting/ftp/ftp-modes-overview.svg",
     "alt": "White diagram comparing active and passive FTP. Control connections go from client to TCP 21; the server initiates active data connections and the client initiates passive data connections."
   },
    {
      id: "ftp-two-channels",
      figLabel: "Summary Diagram",
      partId: "how-ftp-works",
      title: "FTP Dual TCP Channels",
      summary:
        "FTP separates commands on TCP port 21 from file transfers and directory listings on a dedicated Data Connection.",
      keyPoints: [
        "Control Channel stays on TCP port 21 for commands (USER, PASS, LIST, STOR, RETR, PORT, PASV) and numeric status codes.",
        "Data Channel opens a second TCP socket for file payloads and directory listings.",
        "Both channels carry traffic bidirectionally once established."
      ],
      imageSrc: "/media/notes/security/footprinting/ftp/ftp-two-channels.svg",
      mobileImageSrc: "/media/notes/security/footprinting/ftp/ftp-two-channels-mobile.svg",
      swapPath: "public/media/notes/security/footprinting/ftp/ftp-two-channels.svg",
      alt: "Diagram distinguishing Client and FTP Server connected by Control Channel on TCP port 21 (commands USER, PASS, LIST, STOR, RETR, PORT, PASV and status codes) and a separate Data Channel for file transfers and listings.",
      relatedInspectorIds: ["control-channel", "data-channel"]
    },
    {
      id: "ftp-active-mode",
      figLabel: "Active FTP",
      partId: "active-and-passive-ftp",
      title: "Active FTP (PORT)",
      summary:
        "Client connects from port 51000 to server port 21, sends PORT 51001, and the server initiates the Data Connection back (traditionally from source port 20).",
      keyPoints: [
        "Client initiates Control Connection to server TCP port 21.",
        "Client sends PORT specifying its listening endpoint (e.g. port 51001).",
        "Server initiates the Data Connection back toward client port 51001."
      ],
      imageSrc: "/media/notes/security/footprinting/ftp/ftp-active-mode.svg",
      mobileImageSrc: "/media/notes/security/footprinting/ftp/ftp-active-mode-mobile.svg",
      swapPath: "public/media/notes/security/footprinting/ftp/ftp-active-mode.svg",
      alt: "Active FTP sequence showing client port 51000 opening control socket to server port 21, advertising client port 51001 via PORT, and server port 20 initiating the Data Connection back to client port 51001.",
      relatedInspectorIds: ["active-ftp"]
    },
    {
      id: "ftp-passive-mode",
      figLabel: "Passive FTP",
      partId: "active-and-passive-ftp",
      title: "Passive FTP (PASV)",
      summary:
        "Client connects to server port 21, sends PASV, receives a server listening port (e.g. 52000), and opens both TCP connections outbound.",
      keyPoints: [
        "Client initiates Control Connection to server TCP port 21.",
        "Server replies to PASV with its listening ephemeral data port (e.g. port 52000).",
        "Client connects outbound from a local ephemeral port (e.g. 51002) to server port 52000."
      ],
      imageSrc: "/media/notes/security/footprinting/ftp/ftp-passive-mode.svg",
      mobileImageSrc: "/media/notes/security/footprinting/ftp/ftp-passive-mode-mobile.svg",
      swapPath: "public/media/notes/security/footprinting/ftp/ftp-passive-mode.svg",
      alt: "Passive FTP sequence showing client port 51000 connecting to server port 21, sending PASV, receiving listening port 52000, and client port 51002 initiating the Data Connection outbound to server port 52000.",
      relatedInspectorIds: ["passive-ftp"]
    },
    {
      id: "ftp-quick-facts",
      figLabel: "Quick Summary",
      partId: "vsftpd",
      title: "FTP Protocol and Daemon Capabilities",
      summary:
        "Visual reference contrasting FTP capabilities, password authentication, plain-text transport exposure, and anonymous access.",
      keyPoints: [
        "FTP defines the protocol; software such as vsFTPd implements it on the server.",
        "Standard FTP transmits credentials and payloads in plain text."
      ],
      imageSrc: "/media/notes/security/footprinting/ftp/ftp-quick-facts.svg",
      mobileImageSrc: "/media/notes/security/footprinting/ftp/ftp-quick-facts-mobile.svg",
      swapPath: "public/media/notes/security/footprinting/ftp/ftp-quick-facts.svg",
      alt: "Visual summary strip covering FTP operations, username/password login, cleartext security exposure, and anonymous FTP."
    },
    {
      id: "ftp-chroot-sandbox",
      figLabel: "Chroot Sandbox",
      partId: "vsftpd-configuration",
      title: "Pre-Login Sandbox Isolation (secure_chroot_dir)",
      summary:
        "Unprivileged pre-authentication vsFTPd command handlers run inside empty directory /var/run/vsftpd/empty, separated from /etc, /home, and /var.",
      keyPoints: [
        "Applies the Principle of Least Privilege to unauthenticated control handlers.",
        "Not used for sharing, uploading, or downloading user files."
      ],
      placeholderKind: "chroot-sandbox",
      swapPath: "public/media/notes/security/footprinting/ftp/ftp-chroot-sandbox.png",
      alt: "Diagram showing incoming FTP commands routed into an isolated vsFTPd process confined inside /var/run/vsftpd/empty, isolated from /etc, /home, and /var."
    },
    {
      id: "ftp-protocol-security",
      figLabel: "Transport Modes",
      partId: "vsftpd-configuration",
      title: "FTP vs FTPS vs SFTP Transport Security",
      summary:
        "Contrasts unencrypted plain-text FTP, TLS-wrapped FTPS, and SSH-tunneled SFTP.",
      keyPoints: [
        "Standard FTP sends credentials and payloads in plain text.",
        "FTPS wraps FTP control/data sockets in TLS.",
        "SFTP operates over SSH and is a distinct protocol from FTP."
      ],
      placeholderKind: "protocol-security",
      swapPath: "public/media/notes/security/footprinting/ftp/ftp-protocol-security.png",
      alt: "Diagram contrasting plain-text FTP, SSL/TLS-encrypted FTPS, and SSH-based SFTP."
    },
    {
      id: "ftp-anon-enum",
      figLabel: "Anonymous Flow",
      partId: "anonymous-enumeration",
      title: "Anonymous Login and Enumeration Flow",
      summary:
        "Protocol sequence from receiving banner code 220 through anonymous login (230) and directory listing (150 to 226).",
      keyPoints: [
        "220 carries server greeting and software hints.",
        "230 confirms anonymous login succeeded; 150 and 226 bracket Data Channel transfers."
      ],
      placeholderKind: "anon-enum",
      swapPath: "public/media/notes/security/footprinting/ftp/ftp-anon-enum.png",
      alt: "Sequence diagram illustrating TCP 21 connection, 220 welcome banner, anonymous login 230, and ls listing 150 to 226."
    },
    {
      id: "ftp-diagnostics",
      figLabel: "Client vs Server",
      partId: "debugging-ftp",
      title: "Local Client Diagnostics vs Server STAT",
      summary:
        "Separates client-side inspection commands (status, debug, trace) from server-queried session details (quote STAT).",
      keyPoints: [
        "status, debug, and trace inspect client configuration and outgoing commands locally.",
        "quote STAT sends an FTP protocol STAT command to query remote server state."
      ],
      placeholderKind: "diagnostics",
      swapPath: "public/media/notes/security/footprinting/ftp/ftp-diagnostics.png",
      alt: "Diagram separating local FTP client visibility commands (status, debug, trace) from server query command (quote STAT)."
    },
    {
      id: "ftp-nmap-trace",
      figLabel: "Nmap Trace",
      partId: "nmap-footprinting",
      title: "Nmap Script Trace Ephemeral Source Ports",
      summary:
        "NSE scripts open distinct local ephemeral source ports (such as 54228 and 54230) toward target FTP port 21.",
      keyPoints: [
        "Different NSE scripts establish independent TCP sockets from local ephemeral ports.",
        "Target listening port remains TCP port 21."
      ],
      placeholderKind: "nmap-trace",
      swapPath: "public/media/notes/security/footprinting/ftp/ftp-nmap-trace.png",
      alt: "Client-server trace diagram showing scanner 10.10.14.4 using ephemeral local ports 54228 and 54230 to query target 10.129.14.136 port 21."
    }
  ],
  parts: [
    {
      id: "how-ftp-works",
      shortTitle: "How FTP Works",
      title: "How FTP Works",
      takeaway:
        "FTP separates session commands (TCP 21) and payload transfers (TCP 20 or PASV) into two independent TCP connections.",
      intro:
        "FTP (File Transfer Protocol) is an application-layer protocol in the TCP/IP stack (alongside HTTP and POP) used to transfer files between a client and a server over TCP.",
      diagramIds: ["ftp-two-channels"],
      blocks: [
        {
          type: "paragraph",
          text: "**Dual-connection architecture:** Unlike single-socket protocols, FTP keeps commands and file bytes on separate TCP streams."
        },
        {
          type: "comparison-table",
          id: "tbl-ftp-channels",
          columns: ["Channel", "Purpose", "Port"],
          rows: [
            {
              cells: ["Control Channel", "Commands and server responses.", "TCP 21 by default."]
            },
            {
              cells: [
                "Data Channel",
                "Files and directory listings.",
                "TCP 20 as the traditional Active mode source port (depending on configuration), or a negotiated server port in Passive mode."
              ]
            }
          ]
        },
        {
          type: "diagram-embed",
          diagramIds: ["ftp-two-channels"],
          layout: "single",
          hideSummary: true
        },
        {
          type: "subheading",
          id: "control-channel",
          text: "Control Channel",
          level: 3
        },
        {
          type: "paragraph",
          text: "The Control Channel exchanges FTP commands and server responses. It normally remains open throughout the FTP session."
        },
        {
          type: "context-links",
          links: [
            {
              label: "Inspect Control Channel",
              actionKind: "inspect",
              inspectorId: "control-channel"
            }
          ]
        },
        {
          type: "subheading",
          id: "data-channel",
          text: "Data Channel",
          level: 3
        },
        {
          type: "paragraph",
          text: "The Data Channel transfers files and directory listings. It is normally opened when a transfer is required and closed when that transfer finishes."
        },
        {
          type: "context-links",
          links: [
            {
              label: "Inspect Data Channel",
              actionKind: "inspect",
              inspectorId: "data-channel"
            }
          ]
        }
      ]
    },
    {
      id: "active-and-passive-ftp",
      shortTitle: "Active & Passive FTP",
      title: "Active and Passive FTP",
      takeaway:
        "The client always opens Control (TCP 21), while Active mode connects back from the server and Passive mode connects outbound from the client.",
      intro:
        "FTP supports two modes for establishing the Data Connection.",
      diagramIds: ["ftp-modes-overview", "ftp-active-mode", "ftp-passive-mode"],
      blocks: [
        { type: "diagram-embed", diagramIds: ["ftp-modes-overview"], layout: "single", hideSummary: true },
        {
          type: "comparison-table",
          id: "tbl-ftp-modes",
          columns: ["Mode", "Connection initiator"],
          rows: [
            { cells: ["Active FTP", "Server"] },
            { cells: ["Passive FTP", "Client"] }
          ]
        },
        {
          type: "subheading",
          id: "active-ftp",
          text: "Active FTP",
          level: 3
        },
        {
          type: "paragraph",
          text: "The client uses the `PORT` command to tell the server which client endpoint to connect to. The server initiates the Data Connection back to that endpoint."
        },
        {
          type: "context-links",
          links: [
            {
              label: "Explore Active FTP",
              actionKind: "view-diagram",
              inspectorId: "active-ftp"
            }
          ]
        },
        {
          type: "subheading",
          id: "passive-ftp",
          text: "Passive FTP",
          level: 3
        },
        {
          type: "paragraph",
          text: "The client uses the `PASV` command to request a server listening endpoint. The client then initiates the Data Connection outbound."
        },
        {
          type: "context-links",
          links: [
            {
              label: "Explore Passive FTP",
              actionKind: "view-diagram",
              inspectorId: "passive-ftp"
            },
            {
              label: "View Summary Diagram",
              actionKind: "view-diagram",
              overviewSheet: true
            }
          ]
        }
      ]
    },
    {
      id: "vsftpd",
      shortTitle: "vsFTPd",
      title: "vsFTPd",
      takeaway:
        "vsFTPd implements RFC 959 FTP on Linux hosts and reads runtime behavior from `/etc/vsftpd.conf`.",
      intro:
        "vsFTPd (Very Secure FTP Daemon) is a commonly used Linux FTP server. FTP defines the communication protocol, while vsFTPd implements it on the host.",
      diagramIds: ["ftp-quick-facts"],
      blocks: [
        {
          type: "paragraph",
          text: "**Daemon vs. protocol:** A daemon is a background host service; its default directives live in `/etc/vsftpd.conf`."
        },
        {
          type: "context-links",
          links: [
            {
              label: "Setup Guide",
              actionKind: "setup-guide",
              inspectorId: "vsftpd-setup"
            }
          ]
        }
      ]
    },
    {
      id: "vsftpd-configuration",
      shortTitle: "vsFTPd Configuration",
      title: "vsFTPd Configuration Settings",
      takeaway:
        "Audit listeners, PAM/anonymous auth, chroot isolation, owner masking, and TLS encryption first; use the directives reference for banners and logging.",
      intro:
        "Core directives in `/etc/vsftpd.conf` govern how vsFTPd listens, authenticates accounts, isolates processes, exposes directory metadata, and negotiates TLS.",
      diagramIds: ["ftp-chroot-sandbox", "ftp-protocol-security"],
      blocks: [
        {
          type: "subheading",
          id: "core-vsftpd-directives",
          text: "Core Security and Listener Directives",
          level: 3
        },
        {
          type: "settings-table",
          id: "tbl-core-vsftpd-settings",
          rows: [
            {
              setting: "listen=NO",
              summary:
                "Disables standalone IPv4 daemon mode; when both `listen` and `listen_ipv6` are NO, an inetd superserver launches vsFTPd on demand."
            },
            {
              setting: "listen_ipv6=YES",
              summary:
                "Enables standalone listening on an IPv6 socket (may also accept IPv4 traffic depending on OS dual-stack settings)."
            },
            {
              setting: "connect_from_port_20=YES",
              summary:
                "Requests source TCP port 20 for Active FTP Data Connections."
            },
            {
              setting: "anonymous_enable=NO",
              summary: "Disables anonymous login."
            },
            {
              setting: "local_enable=YES",
              summary: "Allows local Linux system accounts to authenticate."
            },
            {
              setting: "pam_service_name=vsftpd",
              summary:
                "Selects `/etc/pam.d/vsftpd` for PAM checks (shared mechanism with SSH and sudo)."
            },
            {
              setting: "secure_chroot_dir=/var/run/vsftpd/empty",
              summary:
                "Empty directory used to isolate pre-authentication vsFTPd command workers under the Principle of Least Privilege; never used for user file shares."
            },
            {
              setting: "chroot_local_user=YES",
              summary: "Confines local authenticated FTP users inside their home directory."
            },
            {
              setting: "chroot_list_enable=YES",
              summary:
                "Activates `/etc/vsftpd.chroot_list` (acts as an allow-browse exception list when `chroot_local_user=YES`, or a confined list when NO)."
            },
            {
              setting: "hide_ids=YES",
              summary:
                "Replaces owner and group names in protocol `LIST` output with `ftp` without altering real disk permissions."
            },
            {
              setting: "ls_recurse_enable=YES",
              summary: "Permits recursive `LIST -R` directory enumeration."
            },
            {
              setting: "ssl_enable=NO",
              summary: "Disables FTPS support; set to YES to allow TLS."
            }
          ]
        },
        {
          type: "paragraph",
          text: "**On-demand listening caveat:** Using `inetd` saves RAM when FTP is rarely used, yet **does not hide TCP port 21 from port scanners** because the superserver keeps port 21 open. Also note that **confinement (`/etc/vsftpd.chroot_list`)** applies after login, whereas `secure_chroot_dir` isolates pre-auth workers."
        },
        {
          type: "context-links",
          links: [
            {
              label: "Open Additional Directives Reference (Banners, Uploads & Logging)",
              actionKind: "reference",
              inspectorId: "vsftpd-directives-reference"
            },
            {
              label: "Inspect Service Startup",
              actionKind: "inspect",
              inspectorId: "service-startup"
            },
            {
              label: "Inspect Process Isolation",
              actionKind: "inspect",
              inspectorId: "process-isolation"
            },
            {
              label: "Inspect Chroot Rules",
              actionKind: "inspect",
              inspectorId: "chroot-rules"
            },
            {
              label: "Compare Directory Listings",
              actionKind: "view-example",
              inspectorId: "compare-listings"
            }
          ]
        },
        {
          type: "subheading",
          id: "encryption-and-security",
          text: "Encryption and Transport Protocols",
          level: 3
        },
        {
          type: "paragraph",
          text: "**Cleartext default:** Standard FTP transmits usernames, passwords, and files unencrypted. **Enabling TLS (`ssl_enable=YES`) and enforcing encryption for logins/data are separate configuration concerns.**"
        },
        {
          type: "comparison-table",
          id: "tbl-protocol-security",
          columns: ["Protocol", "Security"],
          rows: [
            { cells: ["FTP", "Plain text."] },
            { cells: ["FTPS", "FTP wrapped in TLS encryption."] },
            { cells: ["SFTP", "Separate file-transfer subsystem running over SSH."] }
          ]
        },
        {
          type: "context-links",
          links: [
            {
              label: "Inspect TLS Enforcement & Key Paths",
              actionKind: "inspect",
              inspectorId: "transport-security"
            }
          ]
        }
      ]
    },
    {
      id: "ftp-users",
      shortTitle: "FTP Users",
      title: "FTP Users and Access Control",
      takeaway:
        "Accounts listed in `/etc/ftpusers` are rejected at login when PAM enforces the denylist.",
      intro:
        "The `/etc/ftpusers` file lists usernames that are denied FTP access when the authentication policy enforces this denylist.",
      diagramIds: [],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "term-etc-ftpusers",
            title: "Inspect /etc/ftpusers",
            environment: "LINUX",
            copyCommand: "cat /etc/ftpusers",
            lines: [{ kind: "command", prompt: "$", text: "cat /etc/ftpusers", copyable: true }]
          }
        },
        {
          type: "paragraph",
          text: "**Attack surface reduction:** Denylisting `root` and service accounts stops privileged Linux logins from authenticating over FTP."
        },
        {
          type: "context-links",
          links: [
            {
              label: "Inspect PAM and Denylist",
              actionKind: "inspect",
              inspectorId: "pam-denylist"
            }
          ]
        }
      ]
    },
    {
      id: "anonymous-access",
      shortTitle: "Anonymous Access",
      title: "Dangerous Settings and Anonymous Access",
      takeaway:
        "`anonymous_enable=YES` lets anyone inspect exposed files, while upload flags plus writable directories open write abuse.",
      intro:
        "Anonymous FTP permits access without a personal user account. It can support internal distribution, yet permissive settings risk exposing files or allowing unauthorized writes.",
      diagramIds: [],
      blocks: [
        {
          type: "settings-table",
          id: "tbl-dangerous-settings",
          rows: [
            { setting: "anonymous_enable=YES", summary: "Allows anonymous login." },
            {
              setting: "no_anon_password=YES",
              summary: "Removes the anonymous password prompt."
            },
            {
              setting: "anon_root=/home/username/ftp",
              summary: "Sets the directory exposed as root to anonymous users."
            },
            {
              setting: "write_enable=YES",
              summary: "Enables filesystem-modifying FTP commands."
            },
            {
              setting: "anon_upload_enable=YES",
              summary: "Allows anonymous uploads when required permissions permit."
            },
            {
              setting: "anon_mkdir_write_enable=YES",
              summary: "Allows anonymous directory creation when permitted."
            }
          ]
        },
        {
          type: "paragraph",
          text: "**Dual permission requirement:** Anonymous writes succeed only when both `write_enable=YES` (plus upload flags) and matching Linux filesystem write permissions are present."
        },
        {
          type: "context-links",
          links: [
            {
              label: "Inspect Anonymous Access Risks",
              actionKind: "inspect",
              inspectorId: "anonymous-risks"
            }
          ]
        }
      ]
    },
    {
      id: "anonymous-enumeration",
      shortTitle: "Anonymous Enumeration",
      title: "Anonymous Login and Server Enumeration",
      takeaway:
        "Log in as `anonymous` on TCP 21 to inspect the 220 banner, test 230 access, and list exposed directories.",
      intro:
        "Connecting to port 21 reveals the server welcome banner, authentication policy, and exposed directory listings. Use `anonymous` in authorized tests (lab host `10.129.14.136`).",
      diagramIds: ["ftp-anon-enum"],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "term-ftp-anon-cmds",
            title: "Connect and list directory",
            environment: "FTP CLIENT",
            copyCommand: "ftp 10.129.14.136",
            lines: [
              { kind: "command", prompt: "$", text: "ftp 10.129.14.136", copyable: true },
              { kind: "input", prompt: "Name:", text: "anonymous" },
              { kind: "command", prompt: "ftp>", text: "ls", copyable: true }
            ]
          }
        },
        {
          type: "paragraph",
          text: "**Metadata intelligence:** Folder and file names often reveal internal workflows or valid account hints even when file downloads are blocked."
        },
        {
          type: "context-links",
          links: [
            {
              label: "View Complete FTP Session",
              actionKind: "view-output",
              inspectorId: "complete-ftp-session"
            }
          ]
        },
        {
          type: "subheading",
          id: "common-ftp-response-codes",
          text: "Common FTP Response Codes",
          level: 3
        },
        {
          type: "response-codes",
          id: "tbl-response-codes",
          codes: [
            { code: "220", meaning: "Service ready.", tone: "ok" },
            { code: "230", meaning: "Login successful.", tone: "ok" },
            { code: "200", meaning: "Command successful.", tone: "ok" },
            { code: "150", meaning: "About to open the Data Connection.", tone: "info" },
            { code: "226", meaning: "Data transfer completed.", tone: "ok" },
            { code: "530", meaning: "User not logged in.", tone: "alert" }
          ]
        }
      ]
    },
    {
      id: "debugging-ftp",
      shortTitle: "Debugging FTP",
      title: "Debugging FTP Communication",
      takeaway:
        "`status`, `debug`, and `trace` inspect local client behavior, whereas `quote STAT` queries remote server status.",
      intro:
        "FTP clients provide diagnostic commands to inspect local client settings and raw protocol exchanges.",
      diagramIds: ["ftp-diagnostics"],
      blocks: [
        {
          type: "comparison-table",
          id: "tbl-diagnostics-summary",
          columns: ["Command", "Purpose"],
          rows: [
            { cells: ["status", "Displays local FTP client settings."] },
            { cells: ["quote STAT", "Requests status information from the FTP server."] },
            { cells: ["debug", "Displays FTP protocol commands issued by the client."] },
            { cells: ["trace", "Enables packet tracing when supported by the client."] }
          ]
        },
        {
          type: "paragraph",
          text: "**Client vs. server scope:** `status` reads only local client state, whereas `quote STAT` queries the server for live session limits and version details."
        },
        {
          type: "context-links",
          links: [
            {
              label: "View Debug and STAT Example",
              actionKind: "view-output",
              inspectorId: "debug-stat-example"
            }
          ]
        }
      ]
    },
    {
      id: "recursive-listing",
      shortTitle: "Recursive Listing",
      title: "Recursive Directory Listing",
      takeaway:
        "Run `ls -R` when `ls_recurse_enable=YES` is active to enumerate nested folders in one pass.",
      intro:
        "When `ls_recurse_enable=YES` is active on the server, the client can enumerate accessible subdirectories recursively.",
      diagramIds: [],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "term-ftp-ls-r",
            title: "Recursive directory listing",
            environment: "FTP CLIENT",
            copyCommand: "ls -R",
            lines: [{ kind: "command", prompt: "ftp>", text: "ls -R", copyable: true }]
          }
        },
        {
          type: "paragraph",
          text: "**Single-command mapping:** Traverses nested subdirectories automatically without manual `cd` navigation."
        },
        {
          type: "context-links",
          links: [
            {
              label: "View Full Directory Structure",
              actionKind: "view-example",
              inspectorId: "recursive-directory-structure"
            }
          ]
        }
      ]
    },
    {
      id: "file-transfers",
      shortTitle: "File Transfers",
      title: "Downloading and Uploading Files",
      takeaway:
        "Verify read exposure via `get` or `wget -m`, and verify write permissions harmlessly with an empty marker file via `put` (`STOR`).",
      intro:
        "Authorized verification tests read access (`get`, `wget`) and write access (`put` / `STOR`) within agreed scope boundaries.",
      diagramIds: [],
      blocks: [
        {
          type: "subheading",
          id: "download-a-file",
          text: "Download a File",
          level: 3
        },
        {
          type: "paragraph",
          text: "Use `get` (escaping spaces in filenames) to download a single file from the server."
        },
        {
          type: "terminal",
          terminal: {
            id: "term-ftp-get",
            title: "Download single file",
            environment: "FTP CLIENT",
            copyCommand: "get Important\\ Notes.txt",
            lines: [
              { kind: "command", prompt: "ftp>", text: "get Important\\ Notes.txt", copyable: true }
            ]
          }
        },
        {
          type: "context-links",
          links: [
            {
              label: "View Download Output",
              actionKind: "view-output",
              inspectorId: "download-output"
            }
          ]
        },
        {
          type: "subheading",
          id: "download-accessible-files",
          text: "Download Accessible Files",
          level: 3
        },
        {
          type: "paragraph",
          text: "Wget can mirror accessible directories and files in one command."
        },
        {
          type: "terminal",
          terminal: {
            id: "term-wget-mirror",
            title: "Mirror accessible files with Wget",
            environment: "LINUX",
            copyCommand: "wget -m --no-passive ftp://anonymous:anonymous@10.129.14.136",
            lines: [
              {
                kind: "command",
                prompt: "$",
                text: "wget -m --no-passive ftp://anonymous:anonymous@10.129.14.136",
                copyable: true
              }
            ]
          }
        },
        {
          type: "comparison-table",
          id: "tbl-wget-options",
          columns: ["Option", "Description"],
          rows: [
            { cells: ["-m", "Enables mirroring."] },
            { cells: ["--no-passive", "Uses Active FTP."] }
          ]
        },
        {
          type: "context-links",
          links: [
            {
              label: "Inspect Mirroring Example",
              actionKind: "view-example",
              inspectorId: "mirroring-example"
            }
          ]
        },
        {
          type: "subheading",
          id: "upload-a-file",
          text: "Upload a File",
          level: 3
        },
        {
          type: "paragraph",
          text: "The `put` command sends a local file using FTP `STOR`; completion confirms write permissions on the destination directory."
        },
        {
          type: "terminal",
          terminal: {
            id: "term-ftp-put",
            title: "Test write permission safely",
            environment: "FTP CLIENT",
            copyCommand: "touch testupload.txt",
            lines: [
              { kind: "command", prompt: "$", text: "touch testupload.txt", copyable: true },
              { kind: "command", prompt: "ftp>", text: "put testupload.txt", copyable: true }
            ]
          }
        },
        {
          type: "context-links",
          links: [
            {
              label: "View Upload Output",
              actionKind: "view-output",
              inspectorId: "upload-output"
            }
          ]
        },
        {
          type: "subheading",
          id: "security-implications",
          text: "Security Implications",
          level: 3
        },
        {
          type: "paragraph",
          text: "**Chained-risk boundary:** Writable FTP folders alone do not grant code execution; severe impact requires chained weaknesses such as shared web roots or lax OS permissions."
        },
        {
          type: "context-links",
          links: [
            {
              label: "Explore LFI, Log Poisoning & RCE Chains",
              actionKind: "inspect",
              inspectorId: "upload-security-implications"
            }
          ]
        }
      ]
    },
    {
      id: "nmap-footprinting",
      shortTitle: "Nmap Footprinting",
      title: "Footprinting FTP with Nmap",
      takeaway:
        "Combine `-sV -sC -p21` to fingerprint vsFTPd version, anonymous login, and server status in one pass.",
      intro:
        "Nmap detects FTP services, versions, and configuration exposure using the Nmap Scripting Engine (NSE).",
      diagramIds: ["ftp-nmap-trace"],
      blocks: [
        {
          type: "subheading",
          id: "ftp-scripts",
          text: "FTP Scripts",
          level: 3
        },
        {
          type: "paragraph",
          text: "**Local script index:** NSE scripts live under `/usr/share/nmap/scripts/`, and `--script-updatedb` rebuilds Nmap's local script database index rather than downloading scripts from the internet."
        },
        {
          type: "terminal",
          terminal: {
            id: "term-nmap-find-scripts",
            title: "Rebuild script index and locate FTP scripts",
            environment: "LINUX",
            copyCommand: 'find / -type f -name "ftp*" 2>/dev/null | grep scripts',
            lines: [
              { kind: "command", prompt: "$", text: "sudo nmap --script-updatedb", copyable: true },
              {
                kind: "command",
                prompt: "$",
                text: 'find / -type f -name "ftp*" 2>/dev/null | grep scripts',
                copyable: true
              }
            ]
          }
        },
        {
          type: "context-links",
          links: [
            {
              label: "View FTP NSE Scripts",
              actionKind: "inspect",
              inspectorId: "nmap-ftp-scripts"
            }
          ]
        },
        {
          type: "subheading",
          id: "service-enumeration",
          text: "Service Enumeration",
          level: 3
        },
        {
          type: "paragraph",
          text: "Run a focused FTP version and default-script scan:"
        },
        {
          type: "terminal",
          terminal: {
            id: "term-nmap-ftp-scan",
            title: "Focused FTP scan",
            environment: "LINUX",
            copyCommand: "sudo nmap -sV -sC -p21 10.129.14.136",
            lines: [
              {
                kind: "command",
                prompt: "$",
                text: "sudo nmap -sV -sC -p21 10.129.14.136",
                copyable: true
              }
            ]
          }
        },
        {
          type: "comparison-table",
          id: "tbl-nmap-flags",
          columns: ["Option", "Purpose"],
          rows: [
            { cells: ["-sV", "Service and version detection."] },
            { cells: ["-sC", "Default NSE script scanning."] },
            { cells: ["-p21", "Scans TCP port 21."] }
          ]
        },
        {
          type: "paragraph",
          text: "Output can reveal anonymous access, server software versions, accessible directories, and session parameters."
        },
        {
          type: "context-links",
          links: [
            {
              label: "View Full Nmap Results",
              actionKind: "view-output",
              inspectorId: "nmap-full-results"
            }
          ]
        },
        {
          type: "terminal",
          terminal: {
            id: "term-ftp-metasploit-version",
            title: "Identify FTP with Metasploit",
            environment: "MSFCONSOLE",
            caption: "Record the FTP greeting from the isolated lab host as a version hint.",
            lines: [
              { kind: "command", prompt: "msf6 >", text: "use auxiliary/scanner/ftp/ftp_version" },
              { kind: "command", prompt: "msf6 auxiliary(scanner/ftp/ftp_version) >", text: "set RHOSTS 192.168.56.101" },
              { kind: "command", prompt: "msf6 auxiliary(scanner/ftp/ftp_version) >", text: "show options" },
              { kind: "command", prompt: "msf6 auxiliary(scanner/ftp/ftp_version) >", text: "show missing" },
              { kind: "command", prompt: "msf6 auxiliary(scanner/ftp/ftp_version) >", text: "run" }
            ]
          }
        },
        {
          type: "context-links",
          links: [
            {
              label: "Open the Metasploit Framework reference",
              href: "/notes/security/metasploit/framework/"
            }
          ]
        },
        {
          type: "subheading",
          id: "nmap-script-trace",
          text: "Nmap Script Trace",
          level: 3
        },
        {
          type: "paragraph",
          text: "Adding `--script-trace` logs network exchanges sent and received by NSE scripts."
        },
        {
          type: "terminal",
          terminal: {
            id: "term-nmap-script-trace",
            title: "Trace NSE packet exchanges",
            environment: "LINUX",
            copyCommand: "sudo nmap -sV -sC -p21 10.129.14.136 --script-trace",
            lines: [
              {
                kind: "command",
                prompt: "$",
                text: "sudo nmap -sV -sC -p21 10.129.14.136 --script-trace",
                copyable: true
              }
            ]
          }
        },
        {
          type: "context-links",
          links: [
            {
              label: "Inspect Network Trace",
              actionKind: "view-output",
              inspectorId: "nmap-network-trace"
            }
          ]
        }
      ]
    },
    {
      id: "manual-and-tls",
      shortTitle: "Manual & TLS",
      title: "Manual FTP Interaction and TLS",
      takeaway:
        "Use `nc` or `telnet` for raw TCP 21 control probing, and `openssl s_client -starttls ftp` to inspect FTPS certificates.",
      intro:
        "Netcat and Telnet probe banners and raw commands on TCP port 21, while OpenSSL inspects FTPS certificates over STARTTLS.",
      diagramIds: [],
      blocks: [
        {
          type: "subheading",
          id: "manual-interaction",
          text: "Manual Interaction",
          level: 3
        },
        {
          type: "paragraph",
          text: "**Control-only limit:** Netcat and Telnet talk directly to the Control Channel (`TCP 21`) and do not automatically open secondary FTP Data Connections."
        },
        {
          type: "terminal",
          terminal: {
            id: "term-nc-telnet",
            title: "Connect with Netcat or Telnet",
            environment: "LINUX",
            copyCommand: "nc -nv 10.129.14.136 21",
            lines: [
              { kind: "command", prompt: "$", text: "nc -nv 10.129.14.136 21", copyable: true },
              { kind: "command", prompt: "$", text: "telnet 10.129.14.136 21", copyable: true }
            ]
          }
        },
        {
          type: "context-links",
          links: [
            {
              label: "View Manual FTP Session",
              actionKind: "view-example",
              inspectorId: "manual-ftp-session"
            }
          ]
        },
        {
          type: "subheading",
          id: "ftp-over-tls",
          text: "FTP over TLS",
          level: 3
        },
        {
          type: "paragraph",
          text: "**STARTTLS upgrade:** OpenSSL sends `AUTH TLS` on plain-text TCP 21 to negotiate TLS and pull the server X.509 certificate for inspection."
        },
        {
          type: "terminal",
          terminal: {
            id: "term-openssl-starttls",
            title: "Inspect FTPS certificate with OpenSSL",
            environment: "LINUX",
            copyCommand: "openssl s_client -connect 10.129.14.136:21 -starttls ftp",
            lines: [
              {
                kind: "command",
                prompt: "$",
                text: "openssl s_client -connect 10.129.14.136:21 -starttls ftp",
                copyable: true
              }
            ]
          }
        },
        {
          type: "context-links",
          links: [
            {
              label: "Inspect TLS Certificate",
              actionKind: "inspect",
              inspectorId: "tls-certificate"
            }
          ]
        }
      ]
    }
  ],
  inspectors: {
    "control-channel": {
      id: "control-channel",
      label: "Inspect Control Channel",
      category: "Protocol",
      shortDefinition:
        "Persistent TCP control session (default port 21) used to negotiate authentication, data modes, file commands, and status responses.",
      details: [
        "TCP connection establishment: Client initiates a three-way handshake to server TCP port 21 before any FTP commands are sent.",
        "Client and server communication: Both ends send ASCII protocol commands and numeric replies bidirectionally over this control stream.",
        "USER and PASS authentication: Credentials (or anonymous login) are submitted on the control socket unless TLS via AUTH TLS protects the stream.",
        "PORT and PASV negotiation: Coordinates which IP and TCP port will carry the next Data Channel transfer.",
        "LIST, RETR, and STOR commands: Trigger directory listings, file downloads, and file uploads.",
        "Three-digit response codes: Server status codes such as 220, 230, 200, 150, 226, and 530 synchronize every step.",
        "Session lifecycle and termination: Stays open across multiple transfers until the client sends QUIT (221 Goodbye) or the server idle timeout expires."
      ]
    },
    "data-channel": {
      id: "data-channel",
      label: "Inspect Data Channel",
      category: "Protocol",
      shortDefinition:
        "On-demand TCP connection dedicated to transferring directory listings and file payloads cleanly alongside the Control Channel.",
      details: [
        "Temporary TCP connections: Opened for a single LIST, RETR, or STOR transfer and closed cleanly once complete.",
        "Uploading and downloading: Carries file bytes from client to server on STOR and from server to client on RETR.",
        "Directory listings: Returns folder entries and permissions on LIST or LIST -R rather than mixing raw file listings into control replies.",
        "Transfer lifecycle and Control relationship: Negotiated on the Control Channel first (200 after PORT/PASV, 150 before opening, 226 upon closing).",
        "Port negotiation: Uses client-advertised ports in Active mode or server-advertised ephemeral ports in Passive mode.",
        "Transfer restart markers: Interrupted transfers can resume when both client and server support restart markers (REST).",
        "Initiation vs transfer direction: Whichever host initiates the TCP socket (server in Active mode, client in Passive mode) does not restrict which direction file bytes flow afterward."
      ]
    },
    "active-ftp": {
      id: "active-ftp",
      label: "Explore Active FTP",
      category: "Concept",
      shortDefinition:
        "Mode in which the client advertises a listening endpoint with PORT and the server initiates the Data Connection back.",
      steps: [
        "Client port 51000 connects to server port 21 to open the Control Connection.",
        "Client sends PORT on the control channel to advertise its listening data endpoint, for example port 51001.",
        "Server initiates the Data Connection toward client port 51001, traditionally from source port 20 when configured (such as connect_from_port_20=YES).",
        "File data or directory listings then travel in the required direction."
      ],
      details: [],
      diagramId: "ftp-active-mode",
      securityNote:
        "Client-side firewalls and NAT routers commonly block incoming TCP connections initiated by the remote server toward client port 51001."
    },
    "passive-ftp": {
      id: "passive-ftp",
      label: "Explore Passive FTP",
      category: "Concept",
      shortDefinition:
        "Mode in which the server opens a listening port after PASV so the client initiates both Control and Data Connections outbound.",
      steps: [
        "Client port 51000 connects to server port 21 to open the Control Connection.",
        "Client sends PASV over the control channel.",
        "Server replies with an ephemeral listening data port, for example port 52000.",
        "Client connects outbound from a local ephemeral port (for example 51002) to server port 52000."
      ],
      details: [],
      diagramId: "ftp-passive-mode",
      securityNote:
        "Passive FTP generally traverses client-side firewalls and NAT more reliably because all connections originate outbound from the client, though the server must allow inbound traffic to its configured passive data port range."
    },
    "vsftpd-setup": {
      id: "vsftpd-setup",
      label: "vsFTPd Setup Guide",
      category: "Concept",
      shortDefinition:
        "Install the vsFTPd package, filter active directives from /etc/vsftpd.conf, and consult the manual for omitted defaults.",
      details: [
        "Package installation runs on Debian or Ubuntu via apt and places default configuration in /etc/vsftpd.conf.",
        "Note on filtering: grep -v \"#\" excludes every line containing a hash character (#) anywhere on the line, including settings followed by an inline # comment, rather than only full-line comments.",
        "/etc/vsftpd.conf omits many supported options; run man vsftpd.conf to inspect every directive and default behavior."
      ],
      diagramId: "ftp-quick-facts",
      terminals: [
        {
          id: "insp-term-vsftpd-install",
          title: "1. Install vsFTPd",
          environment: "LINUX",
          copyCommand: "sudo apt install vsftpd",
          lines: [{ kind: "command", prompt: "$", text: "sudo apt install vsftpd", copyable: true }]
        },
        {
          id: "insp-term-vsftpd-conf",
          title: "2. View lines without # in /etc/vsftpd.conf",
          environment: "LINUX",
          copyCommand: 'cat /etc/vsftpd.conf | grep -v "#"',
          lines: [
            {
              kind: "command",
              prompt: "$",
              text: 'cat /etc/vsftpd.conf | grep -v "#"',
              copyable: true
            }
          ]
        },
        {
          id: "insp-term-vsftpd-man",
          title: "3. Open full configuration manual",
          environment: "LINUX",
          copyCommand: "man vsftpd.conf",
          lines: [{ kind: "command", prompt: "$", text: "man vsftpd.conf", copyable: true }]
        }
      ]
    },
    "vsftpd-directives-reference": {
      id: "vsftpd-directives-reference",
      label: "Additional vsFTPd Directives (Uploads, Banners, Logging & TLS Files)",
      category: "Directive",
      shortDefinition:
        "Reference directives omitted from the core inline table covering upload ownership, directory notices, greeting banners, transfer logging, and certificate paths.",
      details: [
        "banner_file=/etc/ftp_banner.txt overrides an inline ftpd_banner string when both appear in /etc/vsftpd.conf.",
        "xferlog_enable=YES records uploads and downloads for auditing; verify log retention paths alongside Fail2ban rules."
      ],
      tables: [
        {
          caption: "Upload ownership, banners, time, logging, and TLS key files",
          columns: ["Directive", "Behavior"],
          rows: [
            ["chown_uploads=YES", "Reassigns ownership of anonymously uploaded files."],
            ["chown_username=username", "Specifies the Linux account receiving anonymous uploads."],
            ["dirmessage_enable=YES", "Displays directory entry notices when users enter folders."],
            ["message_file=.message", "Defines the filename holding each directory entry notice."],
            ["ftpd_banner=Welcome to FTP Server", "Sets an inline 220 welcome greeting inside vsftpd.conf."],
            ["banner_file=/etc/ftp_banner.txt", "Loads the 220 greeting from a file and overrides ftpd_banner."],
            ["use_localtime=YES", "Formats directory timestamps in server local time rather than GMT."],
            ["xferlog_enable=YES", "Logs file transfers for operational auditing."],
            ["rsa_cert_file", "Path to the server X.509 certificate for FTPS."],
            ["rsa_private_key_file", "Path to the private key paired with rsa_cert_file."]
          ]
        }
      ]
    },
    "service-startup": {
      id: "service-startup",
      label: "Service Startup & Socket Conflicts",
      category: "Directive",
      shortDefinition:
        "Dual-stack socket binding behavior, systemd/inetd handoff, and port 20 source-port privilege mechanics.",
      details: [
        "Enabling both listen=YES and listen_ipv6=YES simultaneously causes a port 21 bind conflict on default dual-stack Linux kernels unless IPV6_V6ONLY is adjusted.",
        "Linux distributions typically ship listen=NO with listen_ipv6=YES so one dual-stack IPv6 socket handles both IPv6 and IPv4 clients.",
        "When spawned on demand via inetd or a systemd socket unit, the superserver accepts the inbound TCP handshake on port 21 before passing the file descriptor to vsFTPd.",
        "connect_from_port_20=YES relies on privileged port binding (TCP source port 20) for Active Data Connections, which remains configuration-dependent."
      ]
    },
    "process-isolation": {
      id: "process-isolation",
      label: "Pre-Auth Sandbox Architecture",
      category: "Directive",
      shortDefinition:
        "Multi-stage privilege separation and filesystem permissions behind secure_chroot_dir.",
      details: [
        "Startup permission check: vsFTPd refuses to start if /var/run/vsftpd/empty is missing or writable by the unprivileged FTP user.",
        "Privilege drop flow: A privileged parent opens sockets and delegates unauthenticated TCP 21 parsing to a child confined inside this empty directory.",
        "Chroot limits filesystem traversal to a restricted directory tree; it is not a complete security boundary against every process or kernel compromise."
      ],
      diagramId: "ftp-chroot-sandbox"
    },
    "chroot-rules": {
      id: "chroot-rules",
      label: "Authenticated User Chroot Matrix",
      category: "Directive",
      shortDefinition:
        "Decision table for /etc/vsftpd.chroot_list interaction and writable-chroot protections.",
      details: [
        "Writable home directory conflict: Modern vsFTPd blocks chrooted logins with a writable root folder unless allow_writeable_chroot=YES is explicitly configured or write rights sit in a subfolder."
      ],
      tables: [
        {
          caption: "Behavior when chroot_list_enable=YES (/etc/vsftpd.chroot_list)",
          columns: ["chroot_local_user", "Users in the enabled chroot list"],
          rows: [
            ["YES", "Exceptions to the restriction (can browse outside their home)."],
            ["NO", "Users who are restricted (everyone else remains unrestricted)."]
          ]
        }
      ],
      securityNote:
        "Accidental reversal of YES/NO leaves host directories readable to authenticated FTP logins."
    },
    "compare-listings": {
      id: "compare-listings",
      label: "Masked vs Raw Ownership Output (hide_ids & Fail2ban)",
      category: "Directive",
      sourceLabel: "Illustrative example",
      shortDefinition:
        "Side-by-side LIST comparison showing how unmasked UIDs assist username enumeration and SSH password spraying.",
      details: [
        "Leaked usernames or predictable UID numbers (such as 1002) often map directly to local Linux login accounts reusable in SSH or sudo brute-force attempts.",
        "Defensive layer: Fail2ban parses vsFTPd and SSH authentication logs to automatically block source IPs after repeated 530 Login incorrect failures."
      ],
      terminal: {
        id: "insp-term-hide-ids",
        title: "FTP listing comparison",
        sourceLabel: "Illustrative example",
        environment: "FTP CLIENT",
        lines: [
          {
            kind: "output",
            text: "-rw-rw-r-- 1 1002 1002 Calendar.pptx   # Default listing exposes UID/owner"
          },
          {
            kind: "output",
            text: "-rw-rw-r-- 1 ftp  ftp  Calendar.pptx   # With hide_ids=YES enabled"
          }
        ]
      }
    },
    "transport-security": {
      id: "transport-security",
      label: "FTPS Enforcement Directives & Key Paths",
      category: "Protocol",
      shortDefinition:
        "Default certificate locations and mandatory encryption directives beyond ssl_enable=YES.",
      details: [
        "FTP and SFTP are separate protocols: FTPS wraps RFC 959 FTP in TLS inside vsFTPd, whereas SFTP is the SSH File Transfer Protocol subsystem over SSH.",
        "Default Debian/Ubuntu certificate paths commonly point to /etc/ssl/certs/ssl-cert-snakeoil.pem (rsa_cert_file) and /etc/ssl/private/ssl-cert-snakeoil.key (rsa_private_key_file).",
        "Enforcing TLS after enabling ssl_enable=YES requires force_local_logins_ssl=YES and force_local_data_ssl=YES so clients cannot silently fall back to cleartext authentication or transfers."
      ],
      diagramId: "ftp-protocol-security"
    },
    "pam-denylist": {
      id: "pam-denylist",
      label: "PAM Module Flow & Sample /etc/ftpusers",
      category: "Concept",
      sourceLabel: "Illustrative example",
      shortDefinition:
        "How /etc/pam.d/vsftpd enforces /etc/ftpusers via pam_listfile.so and illustrative denylist syntax.",
      details: [
        "When PAM rules in /etc/pam.d/vsftpd invoke pam_listfile.so pointing to /etc/ftpusers, listed accounts fail with 530 Login incorrect even when supplying valid OS credentials.",
        "Illustrative caveat: Usernames such as guest, john, and kevin below show file format only; standard host defaults primarily list system accounts such as root, daemon, and nobody."
      ],
      terminal: {
        id: "insp-term-ftpusers-ex",
        title: "Illustrative /etc/ftpusers entries",
        sourceLabel: "Illustrative example",
        environment: "LINUX",
        copyCommand: "cat /etc/ftpusers",
        lines: [
          { kind: "command", prompt: "$", text: "cat /etc/ftpusers", copyable: true },
          { kind: "output", text: "guest\njohn\nkevin" }
        ]
      }
    },
    "anonymous-risks": {
      id: "anonymous-risks",
      label: "Anonymous Access Risk Scenarios",
      category: "Risk",
      shortDefinition:
        "Operational and security consequences of permissive anonymous_enable, no_anon_password, anon_root, and write flags.",
      details: [
        "Information disclosure: Public directory trees and leftover backup or template files under anon_root reveal internal projects, client names, or credentials.",
        "Unauthorized uploads: write_enable=YES plus anon_upload_enable=YES (with writable Linux permissions) allows external clients to upload malware, Phishing assets, or unwanted payloads.",
        "Unauthorized file modification or deletion: Existing files in shared upload paths can be overwritten or removed via STOR and DELE.",
        "Storage abuse: Repeated uploads or directory creation via anon_mkdir_write_enable=YES can exhaust server disk quotas and disrupt local services."
      ],
      securityNote:
        "Keep anon_root non-writable for anonymous FTP accounts unless an isolated, non-executable dropbox is explicitly required."
    },
    "complete-ftp-session": {
      id: "complete-ftp-session",
      label: "Complete Anonymous FTP Login and ls Output",
      category: "Command",
      sourceLabel: "Abbreviated output",
      shortDefinition:
        "Anonymous connection on 10.129.14.136 showing the 220 banner, 230 login reply, passive/active hints, and root directory listing.",
      details: [
        "220 welcome greeting discloses server software (vsFTPd) or organization context.",
        "230 confirms unauthenticated anonymous login succeeded; 150 and 226 wrap the directory Data Connection."
      ],
      diagramId: "ftp-anon-enum",
      terminal: {
        id: "insp-term-ftp-session",
        title: "Anonymous FTP session",
        sourceLabel: "Abbreviated output",
        environment: "FTP CLIENT",
        copyCommand: "ftp 10.129.14.136",
        lines: [
          { kind: "command", prompt: "$", text: "ftp 10.129.14.136", copyable: true },
          { kind: "output", text: "Connected to 10.129.14.136." },
          {
            kind: "response",
            text: '220 "Welcome to the HTB Academy vsFTP service."',
            statusTone: "ok"
          },
          { kind: "input", prompt: "Name:", text: "anonymous" },
          { kind: "response", text: "230 Login successful.", statusTone: "ok" },
          {
            kind: "output",
            text: "Remote system type is UNIX.\nUsing binary mode to transfer files."
          },
          { kind: "command", prompt: "ftp>", text: "ls", copyable: true },
          {
            kind: "response",
            text: "200 PORT command successful. Consider using PASV.",
            statusTone: "ok"
          },
          { kind: "response", text: "150 Here comes the directory listing.", statusTone: "info" },
          {
            kind: "output",
            text: "Calender.pptx\nClients/\nDocuments/\nEmployees/\nImportant Notes.txt"
          },
          { kind: "response", text: "226 Directory send OK.", statusTone: "ok" }
        ]
      }
    },
    "debug-stat-example": {
      id: "debug-stat-example",
      label: "Debug, Trace, Status, and quote STAT Output",
      category: "Command",
      sourceLabel: "Abbreviated output",
      shortDefinition:
        "Complete client status flags, server-returned 211 STAT report, and outgoing PORT/LIST commands with debug and trace active.",
      details: [
        "Client visibility caveat: debug and trace increase client-side protocol visibility; they do not force the FTP server to disclose extra data beyond what STAT or normal replies already emit.",
        "---> prefixes outgoing client commands sent over the TCP 21 Control Channel."
      ],
      diagramId: "ftp-diagnostics",
      terminal: {
        id: "insp-term-debug-stat",
        title: "Client diagnostics and server STAT exchange",
        sourceLabel: "Abbreviated output",
        environment: "FTP CLIENT",
        copyCommand: "debug\ntrace\nquote STAT\nls",
        lines: [
          { kind: "command", prompt: "ftp>", text: "status", copyable: true },
          {
            kind: "output",
            text: "Connected to 10.129.14.136.\nNo proxy connection.\nMode: stream; Type: binary; Form: non-print; Structure: file\nVerbose: on\nDebugging: off\nUse of PORT cmds: on"
          },
          { kind: "command", prompt: "ftp>", text: "quote STAT", copyable: true },
          { kind: "output", text: "---> STAT" },
          { kind: "response", text: "211 FTP server status:", statusTone: "info" },
          {
            kind: "output",
            text: "     Connected to 10.10.14.4\n     Logged in as ftp\n     TYPE: ASCII\n     No session bandwidth limit\n     Session timeout in seconds is 300\n     Control connection is plain text\n     Data connections will be plain text\n     At session startup, client count was 1\n     vsFTPd 3.0.3 - secure, fast, stable"
          },
          { kind: "response", text: "211 End of status", statusTone: "ok" },
          { kind: "command", prompt: "ftp>", text: "debug", copyable: true },
          { kind: "output", text: "Debugging on (debug=1)." },
          { kind: "command", prompt: "ftp>", text: "trace", copyable: true },
          { kind: "output", text: "Packet tracing on." },
          { kind: "command", prompt: "ftp>", text: "ls", copyable: true },
          { kind: "output", text: "---> PORT 10,10,14,4,188,195" },
          {
            kind: "response",
            text: "200 PORT command successful. Consider using PASV.",
            statusTone: "ok"
          },
          { kind: "output", text: "---> LIST" },
          { kind: "response", text: "150 Here comes the directory listing.", statusTone: "info" },
          { kind: "response", text: "226 Directory send OK.", statusTone: "ok" }
        ]
      }
    },
    "recursive-directory-structure": {
      id: "recursive-directory-structure",
      label: "Recursive Directory Structure (ls -R)",
      category: "Command",
      sourceLabel: "Reconstructed directory tree",
      shortDefinition:
        "Nested hierarchy mapped when ls_recurse_enable=YES allows LIST -R across client workspaces, templates, and notes.",
      details: [
        "Distinction from raw LIST -R: Raw FTP servers emit sequential directory stanzas ending in 226 Directory send OK; the tree layout below reconstructs that nested hierarchy for clarity."
      ],
      terminal: {
        id: "insp-term-tree-full",
        title: "FTP Root hierarchy",
        sourceLabel: "Reconstructed directory tree",
        environment: "FTP CLIENT",
        copyCommand: "ls -R",
        lines: [
          { kind: "command", prompt: "ftp>", text: "ls -R", copyable: true },
          {
            kind: "output",
            text: "FTP Root\n├── Calendar.pptx\n├── Clients\n│   ├── HackTheBox\n│   │   ├── appointments.xlsx\n│   │   ├── contract.docx\n│   │   ├── contract.pdf\n│   │   └── meetings.txt\n│   └── Inlanefreight\n│       ├── appointments.xlsx\n│       ├── contract.docx\n│       ├── meetings.txt\n│       └── proposal.pptx\n├── Documents\n│   ├── appointments-template.xlsx\n│   ├── contract-template.docx\n│   └── contract-template.pdf\n├── Employees\n└── Important Notes.txt"
          }
        ]
      }
    },
    "download-output": {
      id: "download-output",
      label: "Single File Download Output (get)",
      category: "Command",
      sourceLabel: "Abbreviated output",
      shortDefinition:
        "Binary transfer sequence retrieving Important Notes.txt over the Data Connection.",
      details: [
        "Code 150 opens the binary Data Connection and code 226 confirms all 41 bytes were received."
      ],
      terminal: {
        id: "insp-term-get-output",
        title: "get transfer log",
        sourceLabel: "Abbreviated output",
        environment: "FTP CLIENT",
        copyCommand: "get Important\\ Notes.txt",
        lines: [
          { kind: "command", prompt: "ftp>", text: "get Important\\ Notes.txt", copyable: true },
          { kind: "response", text: "150 Opening BINARY mode data connection.", statusTone: "info" },
          { kind: "response", text: "226 Transfer complete.", statusTone: "ok" },
          { kind: "output", text: "41 bytes received." }
        ]
      }
    },
    "mirroring-example": {
      id: "mirroring-example",
      label: "Wget Mirroring Output and Local Directory Tree",
      category: "Command",
      sourceLabel: "Illustrative example",
      shortDefinition:
        "Mirroring accessible directories into a local host folder followed by local tree inspection.",
      details: [
        "Wget creates a local directory matching the target IP or hostname (10.129.14.136/)."
      ],
      securityNote:
        "Bulk downloads generate noticeable network traffic and server log entries that trigger intrusion monitoring; perform mirroring strictly inside authorized scopes.",
      terminal: {
        id: "insp-term-wget-example",
        title: "Wget Active mirror and local tree",
        sourceLabel: "Illustrative example",
        environment: "LINUX",
        copyCommand: "wget -m --no-passive ftp://anonymous:anonymous@10.129.14.136",
        lines: [
          {
            kind: "command",
            prompt: "$",
            text: "wget -m --no-passive ftp://anonymous:anonymous@10.129.14.136",
            copyable: true
          },
          {
            kind: "output",
            text: "Connecting to 10.129.14.136:21... connected.\nLogging in as anonymous ... Logged in!\n==> SYST ... done.    ==> PWD ... done.\n==> TYPE I ... done.  ==> PORT ... done.    ==> LIST ... done.\n...\nDownloaded: 15 files"
          },
          { kind: "command", prompt: "$", text: "tree 10.129.14.136", copyable: true },
          {
            kind: "output",
            text: "10.129.14.136\n├── Calendar.pptx\n├── Clients\n│   ├── HackTheBox\n│   └── Inlanefreight\n├── Documents\n└── Important Notes.txt"
          }
        ]
      }
    },
    "upload-output": {
      id: "upload-output",
      label: "File Upload Output (put / STOR)",
      category: "Command",
      sourceLabel: "Abbreviated output",
      shortDefinition:
        "Client put session translating to FTP STOR to verify write access safely with an empty file.",
      details: [
        "Use a harmless empty marker file when testing write access rather than uploading active payloads during initial footprinting."
      ],
      terminal: {
        id: "insp-term-put-output",
        title: "STOR upload session",
        sourceLabel: "Abbreviated output",
        environment: "FTP CLIENT",
        copyCommand: "put testupload.txt",
        lines: [
          { kind: "command", prompt: "ftp>", text: "put testupload.txt", copyable: true },
          { kind: "output", text: "---> STOR testupload.txt" },
          { kind: "response", text: "150 Ok to send data.", statusTone: "info" },
          { kind: "response", text: "226 Transfer complete.", statusTone: "ok" }
        ]
      }
    },
    "upload-security-implications": {
      id: "upload-security-implications",
      label: "Conditional Escalation Chains (LFI, Log Poisoning & RCE)",
      category: "Risk",
      shortDefinition:
        "Concrete downstream weaknesses that elevate writable FTP shares or server logs to execution.",
      details: [
        "Unauthorized file modification: Overwriting static templates, scheduled scripts, or shared internal documents.",
        "Local File Inclusion (LFI): Reading or including uploaded files when a vulnerable web application shares the FTP directory path.",
        "FTP log poisoning: Injecting attacker-controlled payloads via filenames or usernames when transfer/error logs are parsed unsafely by a web script.",
        "Remote Code Execution (RCE) and privilege escalation: Occurs only when an uploaded executable lands inside a web root, cron job, or privileged loader path."
      ],
      securityNote:
        "Report upload findings alongside exact filesystem path mappings to verify whether an integration path actually exists."
    },
    "nmap-ftp-scripts": {
      id: "nmap-ftp-scripts",
      label: "FTP Nmap Scripting Engine (NSE) Reference",
      category: "Command",
      shortDefinition:
        "Installed FTP scripts in /usr/share/nmap/scripts/ cover discovery, configuration checks, brute-forcing, and specific vulnerability probes.",
      details: [
        "Remember: Having an installed vulnerability-checking NSE script does not imply the scanned target is vulnerable.",
        "Always check NSE script categories and raw responses before acting on script findings (https://nmap.org/book/nse.html)."
      ],
      tables: [
        {
          caption: "Common FTP NSE scripts",
          columns: ["Script", "Purpose"],
          rows: [
            ["ftp-anon", "Checks whether anonymous FTP login is allowed and lists root entries."],
            ["ftp-syst", "Sends SYST and STAT queries to gather server software and status."],
            ["ftp-bounce", "Tests whether PORT allows bouncing connections to third-party hosts."],
            ["ftp-brute", "Performs dictionary authentication audits in authorized scopes."],
            ["ftp-vsftpd-backdoor", "Checks for the historic vsFTPd 2.3.4 backdoor."],
            ["ftp-proftpd-backdoor", "Checks for a known ProFTPD source-tampering backdoor."],
            ["ftp-vuln-cve2010-4221", "Probes ProFTPD for CVE-2010-4221 stack buffer overflow."],
            ["ftp-libopie", "Checks FTP daemons linked against vulnerable libopie versions."]
          ]
        }
      ]
    },
    "nmap-full-results": {
      id: "nmap-full-results",
      label: "Full Nmap FTP Enumeration Output",
      category: "Command",
      sourceLabel: "Abbreviated output",
      shortDefinition:
        "Complete port 21 service enumeration result including ftp-anon anonymous listing and ftp-syst server configuration details.",
      details: [
        "Original source scan command: sudo nmap -sV -p21 -sC -A 10.129.14.136.",
        "Flag redundancy note: Because -A already enables version detection (-sV) and default NSE scripts (-sC), passing -sV and -sC alongside -A is redundant; -sV -sC -p21 suffices when OS fingerprinting and traceroute are not needed."
      ],
      terminal: {
        id: "insp-term-nmap-full",
        title: "Original source scan example",
        sourceLabel: "Abbreviated output",
        environment: "LINUX",
        copyCommand: "sudo nmap -sV -p21 -sC -A 10.129.14.136",
        lines: [
          {
            kind: "command",
            prompt: "$",
            text: "sudo nmap -sV -p21 -sC -A 10.129.14.136",
            copyable: true
          },
          {
            kind: "output",
            text: "PORT   STATE SERVICE VERSION\n21/tcp open  ftp     vsftpd 2.0.8 or later\n| ftp-anon: Anonymous FTP login allowed (FTP code 230)\n|_-rw-r--r--   1 ftp      ftp          41 Jul 20  2022 Important Notes.txt\n| ftp-syst:\n|   STAT:\n| FTP server status:\n|      Connected to 10.10.14.4\n|      Logged in as ftp\n|      TYPE: ASCII\n|      No session bandwidth limit\n|      Session timeout in seconds is 300\n|      Control connection is plain text\n|      Data connections will be plain text\n|      At session startup, client count was 3\n|      vsFTPd 3.0.3 - secure, fast, stable\n|_End of status\nService Info: OS: Unix"
          }
        ]
      }
    },
    "nmap-network-trace": {
      id: "nmap-network-trace",
      label: "Nmap --script-trace NSOCK Communication Log",
      category: "Command",
      sourceLabel: "Abbreviated output",
      shortDefinition:
        "Shows raw NSE socket connections, client ephemeral source ports, control commands, and server responses.",
      details: [
        "Local ephemeral vs target ports: 10.10.14.4:54228 and 10.10.14.4:54230 are client-side ephemeral source ports allocated locally by the scanner OS, whereas 10.129.14.136:21 is the fixed listening FTP service port.",
        "Each NSE script may establish an independent TCP control session using a distinct local source port."
      ],
      diagramId: "ftp-nmap-trace",
      terminal: {
        id: "insp-term-nmap-trace",
        title: "NSOCK trace excerpt",
        sourceLabel: "Abbreviated output",
        environment: "LINUX",
        copyCommand: "sudo nmap -sV -sC -p21 10.129.14.136 --script-trace",
        lines: [
          {
            kind: "command",
            prompt: "$",
            text: "sudo nmap -sV -sC -p21 10.129.14.136 --script-trace",
            copyable: true
          },
          {
            kind: "output",
            text: "NSE: TCP 10.10.14.4:54228 > 10.129.14.136:21 | CONNECT\nNSE: TCP 10.10.14.4:54228 < 10.129.14.136:21 | 220 Welcome to HTB-Academy FTP service.\nNSE: TCP 10.10.14.4:54228 > 10.129.14.136:21 | USER anonymous\nNSE: TCP 10.10.14.4:54228 < 10.129.14.136:21 | 230 Login successful.\nNSE: TCP 10.10.14.4:54228 > 10.129.14.136:21 | PASV\nNSE: TCP 10.10.14.4:54228 > 10.129.14.136:21 | LIST\nNSE: TCP 10.10.14.4:54228 > 10.129.14.136:21 | CLOSE\nNSE: TCP 10.10.14.4:54230 > 10.129.14.136:21 | CONNECT\nNSE: TCP 10.10.14.4:54230 < 10.129.14.136:21 | 220 Welcome to HTB-Academy FTP service.\nNSE: TCP 10.10.14.4:54230 > 10.129.14.136:21 | USER anonymous\nNSE: TCP 10.10.14.4:54230 > 10.129.14.136:21 | SYST\nNSE: TCP 10.10.14.4:54230 < 10.129.14.136:21 | 215 UNIX Type: L8\nNSE: TCP 10.10.14.4:54230 > 10.129.14.136:21 | STAT"
          }
        ]
      }
    },
    "manual-ftp-session": {
      id: "manual-ftp-session",
      label: "Manual Netcat / Telnet FTP Interaction",
      category: "Command",
      sourceLabel: "Illustrative example",
      shortDefinition:
        "Raw TCP port 21 banner capture and manual USER/PASS/QUIT exchange without an FTP client.",
      details: [
        "Stepping manually exposes exact state transitions: 220 banner on connect, 331 password challenge after USER, 230 session ready after PASS, and 221 on QUIT."
      ],
      terminal: {
        id: "insp-term-manual-nc",
        title: "Manual nc control exchange",
        sourceLabel: "Illustrative example",
        environment: "LINUX",
        copyCommand: "nc -nv 10.129.14.136 21",
        lines: [
          { kind: "command", prompt: "$", text: "nc -nv 10.129.14.136 21", copyable: true },
          { kind: "output", text: "Connection to 10.129.14.136 21 port [tcp/ftp] succeeded!" },
          { kind: "response", text: "220 Welcome to HTB-Academy FTP service.", statusTone: "ok" },
          { kind: "input", prompt: ">", text: "USER anonymous" },
          { kind: "response", text: "331 Please specify the password.", statusTone: "info" },
          { kind: "input", prompt: ">", text: "PASS anonymous" },
          { kind: "response", text: "230 Login successful.", statusTone: "ok" },
          { kind: "input", prompt: ">", text: "QUIT" },
          { kind: "response", text: "221 Goodbye.", statusTone: "ok" }
        ]
      }
    },
    "tls-certificate": {
      id: "tls-certificate",
      label: "OpenSSL STARTTLS Certificate and Chain",
      category: "Protocol",
      sourceLabel: "Abbreviated output",
      shortDefinition:
        "Full FTPS certificate fields, verification message, certificate chain, and negotiated TLS 1.3 cipher details retrieved via -starttls ftp.",
      details: [
        "Inspecting TLSv1.3 cipher negotiation (TLS_AES_256_GCM_SHA384) alongside the X.509 chain extracts internal hostnames (master.inlanefreight.htb) and trust flags (verify error:num=18)."
      ],
      tables: [
        {
          caption: "Extracted Certificate Metadata",
          columns: ["Field", "Example Value"],
          rows: [
            ["Country", "US"],
            ["State", "California"],
            ["Locality", "Sacramento"],
            ["Organization", "Inlanefreight"],
            ["Organizational Unit", "Dev"],
            ["Common Name", "master.inlanefreight.htb"],
            ["Email Address", "admin@inlanefreight.htb"],
            ["Certificate Type", "Self-signed (verify error:num=18)"]
          ]
        }
      ],
      securityNote:
        "Self-signed X.509 certificate Subject fields can contain arbitrary values and must not be assumed authentic without independent verification.",
      terminal: {
        id: "insp-term-openssl-full",
        title: "OpenSSL s_client -starttls ftp session",
        sourceLabel: "Abbreviated output",
        environment: "LINUX",
        copyCommand: "openssl s_client -connect 10.129.14.136:21 -starttls ftp",
        lines: [
          {
            kind: "command",
            prompt: "$",
            text: "openssl s_client -connect 10.129.14.136:21 -starttls ftp",
            copyable: true
          },
          {
            kind: "output",
            text: "CONNECTED(00000003)\ndepth=0 C = US, ST = California, L = Sacramento, O = Inlanefreight, OU = Dev, CN = master.inlanefreight.htb, emailAddress = admin@inlanefreight.htb\nverify error:num=18:self-signed certificate\nverify return:1\n---\nCertificate chain\n 0 s:C = US, ST = California, L = Sacramento, O = Inlanefreight, OU = Dev, CN = master.inlanefreight.htb, emailAddress = admin@inlanefreight.htb\n   i:C = US, ST = California, L = Sacramento, O = Inlanefreight, OU = Dev, CN = master.inlanefreight.htb, emailAddress = admin@inlanefreight.htb\n---\nServer certificate\n-----BEGIN CERTIFICATE-----\n... (PEM certificate omitted for brevity) ...\n-----END CERTIFICATE-----\n---\nSSL-Session:\n    Protocol  : TLSv1.3\n    Cipher    : TLS_AES_256_GCM_SHA384\n    Verify return code: 18 (self-signed certificate)\n---\n220 Welcome to HTB-Academy FTP service."
          }
        ]
      }
    }
  }
};
