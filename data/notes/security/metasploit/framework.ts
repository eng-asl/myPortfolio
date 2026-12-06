import type { SecurityNoteEntry } from "@/types/security-notes";

export const metasploitNote: SecurityNoteEntry = {
  "slug": "framework",
  "folderSlug": "metasploit",
  "folderTitle": "Metasploit",
  "title": "Metasploit Framework",
  "summary": "Metasploit Framework is an open-source, modular penetration-testing toolkit.",
  "publishedAt": "2026-12-01",
  "updatedAt": "2026-12-06",
  "difficulty": "Toolkit",
  "readingTime": 28,
  "tags": [
    "Security",
    "Metasploit",
    "PostgreSQL",
    "Nmap",
    "Enumeration",
    "Meterpreter",
    "Sessions"
  ],
  "protocolBadge": "Security Toolkit",
  "ports": "Module-specific ports",
  "daemon": "PostgreSQL (optional database)",
  "inlineInspectorsOnly": true,
  "quickFacts": [
    {
      "label": "Console",
      "value": "msfconsole"
    },
    {
      "label": "Storage",
      "value": "PostgreSQL and workspaces.",
      "inspectorId": "database-initialization"
    },
    {
      "label": "Discovery",
      "value": "Nmap imports and auxiliary scanners."
    }
  ],
  "diagrams": [
    {
      "id": "process-privileges",
      "partId": "payloads",
      "figLabel": "Process context",
      "title": "Account creation under two privilege levels",
      "summary": "",
      "keyPoints": [],
      "imageSrc": "/media/notes/security/metasploit/framework/process-privileges.svg",
      "swapPath": "public/media/notes/security/metasploit/framework/process-privileges.svg",
      "alt": "The same request to create a local account is denied to a standard user without account-management rights. An elevated administrator can create it if policy permits."
    },
    {
      "id": "bind-vs-reverse-shell",
      "figLabel": "Shell direction",
      "partId": "communication",
      "title": "Bind shell and reverse shell connection direction",
      "summary": "The attacker stays left in blue and the target stays right in gold; only the listener and connection direction change.",
      "keyPoints": [],
      "imageSrc": "/media/notes/security/metasploit/framework/bind-vs-reverse-shell.webp",
      "swapPath": "public/media/notes/security/metasploit/framework/bind-vs-reverse-shell.webp",
      "alt": "Side-by-side shell paths with the blue attacker fixed on the left and the gold target fixed on the right: bind connects attacker to target, while reverse connects target back to attacker."
    }
  ],
  "references": [
    {
      "label": "Kali Linux Metasploit setup",
      "href": "https://www.kali.org/docs/tools/starting-metasploit-framework-in-kali/",
      "detail": "PostgreSQL and msfdb commands for the Kali package."
    },
    {
      "label": "Metasploit database support",
      "href": "https://docs.metasploit.com/docs/using-metasploit/intermediate/metasploit-database-support.html",
      "detail": "Database setup, connection checks, and reset behavior."
    },
    {
      "label": "Metasploit console and modules",
      "href": "https://docs.metasploit.com/docs/using-metasploit/basics/using-metasploit.html",
      "detail": "Module search, selection, and options."
    },
    {
      "label": "Managing sessions",
      "href": "https://docs.metasploit.com/docs/using-metasploit/basics/managing-sessions.html",
      "detail": "Session listing, interaction and lifecycle commands."
    },
    {
      "label": "Metasploit payload types",
      "href": "https://docs.metasploit.com/api/Msf/Payload/Type.html",
      "detail": "Framework definitions for singles, stages, and stagers."
    },
    {
      "label": "Nmap TCP SYN scan",
      "href": "https://nmap.org/book/synscan.html",
      "detail": "TCP response patterns and port states."
    }
  ],
  "parts": [
    {
      "id": "fundamentals",
      "shortTitle": "01. Fundamentals",
      "title": "01. Fundamentals",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "sub-sections",
          "sections": [
            {
              "id": "part-what-metasploit",
              "label": "What is Metasploit?",
              "shortLabel": "What is Metasploit?",
              "title": "What is Metasploit?",
              "intro": "Metasploit is a modular penetration-testing framework. Open its console with `msfconsole`, then choose modules by the tasks they perform. The table below introduces the module families.",
              "diagramIds": [],
              "blocks": []
            },
            {
              "id": "part-module-types",
              "label": "Module Types",
              "shortLabel": "Module Types",
              "title": "Module Types",
              "intro": "",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "comparison-table",
                  "id": "msf-module-types",
                  "columns": [
                    "Module type",
                    "Purpose"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "Auxiliary",
                        "Perform supporting tasks such as service identification."
                      ],
                      "inspectorId": "module-types"
                    },
                    {
                      "cells": [
                        "Exploit",
                        "Exercise a vulnerability."
                      ]
                    },
                    {
                      "cells": [
                        "Payload",
                        "Define the action performed on execution."
                      ]
                    },
                    {
                      "cells": [
                        "Post",
                        "Work within an existing session."
                      ]
                    },
                    {
                      "cells": [
                        "Encoder",
                        "Change how payload bytes are represented."
                      ]
                    },
                    {
                      "cells": [
                        "NOP",
                        "Generate no-operation instructions."
                      ]
                    },
                    {
                      "cells": [
                        "Evasion",
                        "Evaluate detection controls."
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "id": "part-directories",
              "label": "Metasploit Directory Structure",
              "shortLabel": "Metasploit Directory Structure",
              "title": "Directory Structure",
              "intro": "Installation paths vary by distribution and installer.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "comparison-table",
                  "id": "msf-kali-paths",
                  "columns": [
                    "Path",
                    "Contents"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "/usr/share/metasploit-framework/modules/",
                        "Built-in module directories."
                      ]
                    },
                    {
                      "cells": [
                        "/usr/share/metasploit-framework/data/wordlists/",
                        "Framework-provided wordlists."
                      ]
                    },
                    {
                      "cells": [
                        "/usr/share/wordlists/",
                        "Distribution-provided wordlists, if installed."
                      ]
                    },
                    {
                      "cells": [
                        "~/.msf4/",
                        "User settings and data."
                      ]
                    }
                  ]
                },
                {
                  "type": "code-sample",
                  "lines": [
                    "/usr/share/metasploit-framework/",
                    "\u251c\u2500\u2500 modules/",
                    "\u2502   \u251c\u2500\u2500 auxiliary/",
                    "\u2502   \u251c\u2500\u2500 exploits/",
                    "\u2502   \u251c\u2500\u2500 payloads/",
                    "\u2502   \u251c\u2500\u2500 encoders/",
                    "\u2502   \u251c\u2500\u2500 post/",
                    "\u2502   \u251c\u2500\u2500 nops/",
                    "\u2502   \u2514\u2500\u2500 evasion/",
                    "\u251c\u2500\u2500 data/",
                    "\u2502   \u2514\u2500\u2500 wordlists/",
                    "\u251c\u2500\u2500 plugins/",
                    "\u2514\u2500\u2500 tools/"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "database-management",
      "shortTitle": "02. Environment Setup",
      "title": "02. Environment Setup",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "sub-sections",
          "sections": [
            {
              "id": "part-database",
              "label": "Database Initialization",
              "shortLabel": "Database Initialization",
              "title": "Database Initialization",
              "intro": "Metasploit uses PostgreSQL to organize hosts, services and vulnerabilities. On Kali Linux, check the service first, initialize the database on first use, then verify the connection from the console.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "terminal",
                  "terminal": {
                    "id": "msf-kali-db-status",
                    "title": "1. Check the database status",
                    "environment": "LINUX",
                    "lines": [
                      {
                        "kind": "command",
                        "text": "sudo systemctl status postgresql"
                      },
                      {
                        "kind": "command",
                        "text": "sudo msfdb status"
                      }
                    ]
                  }
                },
                {
                  "type": "comparison-table",
                  "id": "msf-db-commands",
                  "title": "2. Manage the database",
                  "columns": [
                    "Command",
                    "Purpose"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "sudo systemctl start postgresql",
                        "Start a stopped service."
                      ]
                    },
                    {
                      "cells": [
                        "sudo systemctl enable --now postgresql",
                        "Start now and at boot."
                      ]
                    },
                    {
                      "cells": [
                        "sudo msfdb init",
                        "Set up the database on first use."
                      ],
                      "inspectorId": "database-initialization"
                    },
                    {
                      "cells": [
                        "msfconsole",
                        "Launch the console as your regular user."
                      ]
                    }
                  ]
                },
                {
                  "type": "terminal",
                  "terminal": {
                    "id": "msf-console-db-status",
                    "title": "3. Verify the connection",
                    "environment": "MSFCONSOLE",
                    "lines": [
                      {
                        "kind": "command",
                        "prompt": "msf6 >",
                        "text": "db_status"
                      },
                      {
                        "kind": "output",
                        "text": "[*] Connected to msf. Connection type: postgresql."
                      }
                    ]
                  }
                },
                {
                  "type": "paragraph",
                  "text": "If the console reports no connection, check the PostgreSQL service and the database connection settings. The `msfdb reinit` command resets the database and can delete existing records."
                },
                {
                  "type": "subheading",
                  "text": "What works without a database?"
                },
                {
                  "type": "paragraph",
                  "text": "Many modules still run. To save discovered hosts, services and vulnerabilities across sessions, or to organize records into workspaces, connect the database."
                }
              ]
            },
            {
              "id": "part-workspaces",
              "label": "Workspace Management",
              "shortLabel": "Workspace Management",
              "title": "Workspace Management",
              "intro": "A workspace is a named collection of database records. Use a separate workspace for each engagement to keep its hosts, services and findings together.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "comparison-table",
                  "id": "workspace-commands",
                  "columns": [
                    "Command",
                    "Purpose"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "workspace",
                        "List the workspaces."
                      ]
                    },
                    {
                      "cells": [
                        "workspace lab01",
                        "Switch to lab01."
                      ]
                    },
                    {
                      "cells": [
                        "workspace -a lab01",
                        "Create lab01 and make it active."
                      ]
                    },
                    {
                      "cells": [
                        "workspace -d lab01",
                        "Delete lab01 and its associated records."
                      ]
                    }
                  ]
                },
                {
                  "type": "terminal",
                  "terminal": {
                    "id": "msf-workspace-basics",
                    "title": "List available workspaces",
                    "environment": "MSFCONSOLE",
                    "lines": [
                      {
                        "kind": "command",
                        "prompt": "msf6 >",
                        "text": "workspace"
                      },
                      {
                        "kind": "output",
                        "text": "  default"
                      },
                      {
                        "kind": "output",
                        "text": "* lab01"
                      },
                      {
                        "kind": "output",
                        "text": "  lab02"
                      }
                    ]
                  }
                },
                {
                  "type": "paragraph",
                  "text": "The asterisk marks the active workspace. New records go into `lab01` in this example."
                }
              ]
            },
            {
              "id": "part-nmap-integration",
              "label": "Nmap Integration",
              "shortLabel": "Nmap Integration",
              "title": "Nmap Integration",
              "intro": "Nmap results saved in the active workspace can be filtered and reused without repeating a scan.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "terminal",
                  "terminal": {
                    "id": "msf-import-nmap",
                    "title": "Import an existing Nmap XML report",
                    "environment": "MSFCONSOLE",
                    "lines": [
                      {
                        "kind": "command",
                        "prompt": "msf6 >",
                        "text": "db_import scan.xml"
                      }
                    ]
                  }
                },
                {
                  "type": "paragraph",
                  "text": "For scans started inside the console, `db_nmap` saves supported results directly to the active workspace. Both methods populate the same records."
                },
                {
                  "type": "comparison-table",
                  "id": "msf-db-query-commands",
                  "title": "Read the stored results",
                  "columns": [
                    "Command",
                    "Purpose"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "hosts",
                        "List discovered hosts."
                      ]
                    },
                    {
                      "cells": [
                        "services",
                        "List recorded ports and services."
                      ]
                    },
                    {
                      "cells": [
                        "services -p 445",
                        "Show service records for port 445."
                      ]
                    },
                    {
                      "cells": [
                        "services -S http",
                        "Search service records for HTTP."
                      ]
                    },
                    {
                      "cells": [
                        "vulns",
                        "List recorded vulnerabilities."
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "working-with-metasploit",
      "shortTitle": "03. Working with Metasploit",
      "title": "03. Working with Metasploit",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "sub-sections",
          "sections": [
            {
              "id": "part-console-commands",
              "label": "Essential Console Commands",
              "shortLabel": "Essential Console Commands",
              "title": "Essential Console Commands",
              "intro": "These commands let you navigate the console, search for modules, configure their options and execute them.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "comparison-table",
                  "id": "msf-console-commands",
                  "columns": [
                    "Command",
                    "Purpose"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "help / ?",
                        "List available commands."
                      ]
                    },
                    {
                      "cells": [
                        "banner",
                        "Display the Metasploit banner."
                      ]
                    },
                    {
                      "cells": [
                        "search type:auxiliary name:ssh",
                        "Find auxiliary modules by type and name."
                      ]
                    },
                    {
                      "cells": [
                        "use <module>",
                        "Select by path or by index in the current results."
                      ]
                    },
                    {
                      "cells": [
                        "info",
                        "Read details and references for the selected module."
                      ]
                    },
                    {
                      "cells": [
                        "show options / show advanced",
                        "Review standard and advanced settings."
                      ]
                    },
                    {
                      "cells": [
                        "show missing",
                        "List required options that are still unset. An empty list does not confirm that the configured target or port is correct."
                      ]
                    },
                    {
                      "cells": [
                        "show payloads",
                        "List compatible payloads where supported."
                      ]
                    },
                    {
                      "cells": [
                        "set OPTION VALUE / unset OPTION",
                        "Set or clear an option."
                      ]
                    },
                    {
                      "cells": [
                        "check",
                        "Run the module's check if supported."
                      ]
                    },
                    {
                      "cells": [
                        "run",
                        "Execute the selected module."
                      ]
                    },
                    {
                      "cells": [
                        "back",
                        "Leave the current module."
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "id": "part-module-options",
              "label": "Common Module Options",
              "shortLabel": "Common Module Options",
              "title": "Common Module Options",
              "intro": "Each module defines its own required and optional fields. Use `show options` to see which fields the selected module supports.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "settings-table",
                  "id": "msf-common-options",
                  "settingLabel": "Option",
                  "actionLabel": "Extra information",
                  "rows": [
                    {
                      "setting": "LHOST",
                      "summary": "Local-side IP address.",
                      "inspectorId": "lhost"
                    },
                    {
                      "setting": "LPORT",
                      "summary": "Local callback or listener port.",
                      "inspectorId": "lport"
                    },
                    {
                      "setting": "RHOST",
                      "summary": "IP address or hostname of a single remote host.",
                      "inspectorId": "rhost"
                    },
                    {
                      "setting": "RHOSTS",
                      "summary": "Remote address, list, or range accepted by a scanner.",
                      "inspectorId": "rhosts"
                    },
                    {
                      "setting": "RPORT",
                      "summary": "Remote service port.",
                      "inspectorId": "rport"
                    },
                    {
                      "setting": "PORTS",
                      "summary": "Port list or range for a scanner.",
                      "inspectorId": "ports"
                    },
                    {
                      "setting": "THREADS",
                      "summary": "Number of scanning tasks that can run concurrently.",
                      "inspectorId": "threads"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "reconnaissance",
      "shortTitle": "04. Reconnaissance & Enumeration",
      "title": "04. Reconnaissance & Enumeration",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "sub-sections",
          "sections": [
            {
              "id": "part-port-scanning",
              "label": "Port Scanning",
              "shortLabel": "Port Scanning",
              "title": "Port Scanning",
              "intro": "Port scanning identifies open, closed and filtered ports. An open port indicates that a service is listening.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "subheading",
                  "text": "TCP SYN Port Scanning"
                },
                {
                  "type": "paragraph",
                  "text": "A SYN scan interprets the response to the initial SYN packet and ends an open-port attempt before completing the handshake."
                },
                {
                  "type": "paragraph",
                  "text": "A connect scan uses the operating system's connection function to complete the handshake. The following console example uses this method."
                },
                {
                  "type": "paragraph",
                  "text": "Metasploit's auxiliary SYN scanner uses the same half-open technique as Nmap. It reads the response to a SYN probe without completing the TCP three-way handshake."
                },
                {
                  "type": "terminal",
                  "terminal": {
                    "id": "console-port-scan",
                    "environment": "MSFCONSOLE",
                    "title": "Check the local web service from msfconsole",
                    "lines": [
                      {
                        "kind": "command",
                        "prompt": "msf6 >",
                        "text": "db_nmap -sT -p 80,443 127.0.0.1"
                      },
                      {
                        "kind": "command",
                        "prompt": "msf6 >",
                        "text": "services 127.0.0.1"
                      }
                    ]
                  }
                },
                {
                  "type": "paragraph",
                  "text": "This example uses a TCP connect scan of two ports on the console machine. With the database connected, `services` displays its stored service records."
                },
                {
                  "type": "context-links",
                  "links": [
                    {
                      "label": "Nmap: the handshake and SYN scan results",
                      "href": "/notes/security/footprinting/nmap/#part-tcp-scans"
                    }
                  ]
                }
              ]
            },
            {
              "id": "part-service-enumeration",
              "label": "Service Enumeration",
              "shortLabel": "Service Enumeration",
              "title": "Service Enumeration",
              "intro": "Auxiliary modules can also identify services running on open ports. A version scanner queries a service for its software version, banner or protocol details.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "comparison-table",
                  "id": "msf-service-scanners",
                  "title": "Common Service Version Scanners",
                  "columns": [
                    "Protocol",
                    "Auxiliary module"
                  ],
                  "compactFirstColumn": true,
                  "actionLabel": "Extra information",
                  "rows": [
                    {
                      "cells": [
                        "SMB",
                        "`auxiliary/scanner/smb/smb_version`"
                      ],
                      "inspectorId": "service-smb"
                    },
                    {
                      "cells": [
                        "SSH",
                        "`auxiliary/scanner/ssh/ssh_version`"
                      ],
                      "inspectorId": "service-ssh"
                    },
                    {
                      "cells": [
                        "FTP",
                        "`auxiliary/scanner/ftp/ftp_version`"
                      ],
                      "inspectorId": "service-ftp"
                    },
                    {
                      "cells": [
                        "SMTP",
                        "`auxiliary/scanner/smtp/smtp_version`"
                      ],
                      "inspectorId": "service-smtp"
                    },
                    {
                      "cells": [
                        "IMAP",
                        "`auxiliary/scanner/imap/imap_version`"
                      ],
                      "inspectorId": "service-imap"
                    },
                    {
                      "cells": [
                        "POP3",
                        "`auxiliary/scanner/pop3/pop3_version`"
                      ],
                      "inspectorId": "service-pop3"
                    },
                    {
                      "cells": [
                        "HTTP",
                        "`auxiliary/scanner/http/http_version`"
                      ],
                      "inspectorId": "service-http"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "exploit-selection",
      "shortTitle": "05. Exploit Selection",
      "title": "05. Exploit Selection",
      "intro": "Choosing the right exploit requires more than matching a software version.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "sub-sections",
          "sections": [
            {
              "id": "part-exploit-selection-checklist",
              "label": "Must Memorize: Choose the Exploit",
              "shortLabel": "Must Memorize: Choose the Exploit",
              "title": "Choosing the Exploit",
              "intro": "",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "bullets",
                  "items": [
                    "**Platform:** Windows, Linux, etc.",
                    "**Architecture:** x86, x64, etc.",
                    "**Service:** The targeted application or network service.",
                    "**Version:** The exact software version.",
                    "**Prerequisites:** Required access, permissions, and configuration.",
                    "**Exploit Rank:** The expected reliability of the exploit.",
                    "**Side Effects:** Potential crashes, service interruptions, or system instability."
                  ],
                  "lead": "Before selecting an exploit, verify:"
                },
                {
                  "type": "subheading",
                  "text": "Version Matching and Validation"
                },
                {
                  "type": "bullets",
                  "items": [
                    "Identify the exact product and version.",
                    "Review the vulnerability advisory.",
                    "Read the exploit documentation.",
                    "Verify the required conditions."
                  ]
                },
                {
                  "type": "callout",
                  "tone": "info",
                  "title": "A version match is not proof of vulnerability.",
                  "body": [
                    "A matching version does not guarantee successful exploitation or session establishment."
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "payloads",
      "shortTitle": "06. Understanding Payloads",
      "title": "06. Understanding Payloads",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "sub-sections",
          "sections": [
            {
              "id": "part-payload-functionality",
              "label": "Payload Functionality",
              "shortLabel": "Payload Functionality",
              "title": "Payload Functionality",
              "intro": "",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "paragraph",
                  "text": "Some payloads establish an interactive session. Others perform a single action and finish."
                },
                {
                  "type": "comparison-table",
                  "id": "msf-payload-functions",
                  "columns": [
                    "Payload",
                    "Functionality"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "windows/meterpreter/reverse_tcp",
                        "Interactive Meterpreter session over a reverse TCP connection."
                      ]
                    },
                    {
                      "cells": [
                        "windows/exec",
                        "A predefined command in an x86 process."
                      ]
                    },
                    {
                      "cells": [
                        "windows/x64/exec",
                        "A predefined command in an x64 process."
                      ]
                    },
                    {
                      "cells": [
                        "windows/adduser",
                        "Account creation, subject to the permissions of the process."
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "id": "part-shell-vs-meterpreter",
              "label": "Traditional Command Shell vs. Meterpreter",
              "shortLabel": "Traditional Command Shell vs. Meterpreter",
              "title": "Shell vs. Meterpreter",
              "intro": "",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "paragraph",
                  "text": "A traditional shell accepts commands from the operating system's command interpreter. Meterpreter has its own commands, protocol and extensions. Both operate within the permissions of the process hosting them."
                }
              ]
            },
            {
              "id": "part-payload-types",
              "label": "Staged Payloads",
              "shortLabel": "Staged Payloads",
              "title": "Staged Payloads",
              "intro": "Staged and stageless describe how a payload is delivered.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "paragraph",
                  "text": "A small first component, the stager, loads the stage. The stage contains the main functionality. This keeps the initial delivery small, but an interrupted second transfer can prevent the stage from loading."
                },
                {
                  "type": "payload-figure",
                  "variant": "staged",
                  "description": "Source to target, in two transfers: first the stager, then the stage."
                }
              ]
            },
            {
              "id": "part-stageless-payloads",
              "label": "Stageless Payloads",
              "shortLabel": "Stageless Payloads",
              "title": "Stageless Payloads",
              "intro": "",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "paragraph",
                  "text": "The complete payload arrives in one unit. The first delivery is usually larger, and initialization needs no second transfer."
                },
                {
                  "type": "payload-figure",
                  "variant": "stageless",
                  "description": "Source to target, in a single transfer containing the complete payload."
                }
              ]
            },
            {
              "id": "part-payload-names",
              "label": "Payload Naming Conventions",
              "shortLabel": "Payload Naming Conventions",
              "title": "Reading Payload Names",
              "intro": "",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "paragraph",
                  "text": "In many Metasploit names, a slash separates the stage and stager. A related stageless name often joins the function and transport with an underscore. Read the components from left to right."
                },
                {
                  "type": "payload-figure",
                  "variant": "names",
                  "description": "Common naming patterns: staged, platform/stage/stager. Stageless, platform/function_transport."
                },
                {
                  "type": "comparison-table",
                  "id": "msf-payload-name-components",
                  "columns": [
                    "Component",
                    "What it identifies",
                    "Examples"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "Platform",
                        "Operating system",
                        "Windows, Linux"
                      ]
                    },
                    {
                      "cells": [
                        "Architecture",
                        "Processor family, when specified",
                        "x86, x64, ARM"
                      ]
                    },
                    {
                      "cells": [
                        "Stage",
                        "Main functionality",
                        "Shell, Meterpreter"
                      ]
                    },
                    {
                      "cells": [
                        "Stager",
                        "Component that loads the stage",
                        "Reverse TCP stager"
                      ]
                    },
                    {
                      "cells": [
                        "Transport",
                        "Communication mechanism",
                        "TCP, HTTP, HTTPS"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "id": "part-payload-architecture",
              "label": "Payload Architecture (x86 vs. x64)",
              "shortLabel": "Payload Architecture (x86 vs. x64)",
              "title": "Payload Architecture (x86 vs. x64)",
              "intro": "",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "comparison-table",
                  "id": "payload-architecture-types",
                  "columns": [
                    "Architecture",
                    "Description"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "x86",
                        "32-bit architecture."
                      ]
                    },
                    {
                      "cells": [
                        "x64",
                        "64-bit architecture."
                      ]
                    }
                  ]
                },
                {
                  "type": "paragraph",
                  "text": "A 64-bit operating system may also support 32-bit processes. The operating system and the process can therefore have different architectures."
                }
              ]
            },
            {
              "id": "part-payload-privileges",
              "label": "Payload Privileges",
              "shortLabel": "Payload Privileges",
              "title": "Payload Privileges",
              "intro": "",
              "diagramIds": [
                "process-privileges"
              ],
              "blocks": [
                {
                  "type": "paragraph",
                  "text": "A payload runs with the permissions of its user or process. Successful execution alone does not grant administrative privileges."
                },
                {
                  "type": "diagram-embed",
                  "diagramIds": [
                    "process-privileges"
                  ],
                  "disableZoom": true,
                  "hideSummary": true
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "communication",
      "shortTitle": "07. Handlers & Communication",
      "title": "07. Handlers & Communication",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "sub-sections",
          "sections": [
            {
              "id": "part-handler",
              "label": "Handler vs. Listener",
              "shortLabel": "Handler vs. Listener",
              "title": "Handler vs. Listener",
              "intro": "",
              "diagramIds": [
                "bind-vs-reverse-shell"
              ],
              "blocks": [
                {
                  "type": "paragraph",
                  "text": "**Handler:** A Metasploit component responsible for establishing and managing communication with a payload running on a remote system."
                },
                {
                  "type": "paragraph",
                  "text": "**Listener:** A component that waits for incoming network connections on a specific port."
                },
                {
                  "type": "subheading",
                  "text": "Bind TCP vs. Reverse TCP"
                },
                {
                  "type": "paragraph",
                  "text": "The main difference is which side initiates the connection."
                },
                {
                  "type": "diagram-embed",
                  "diagramIds": [
                    "bind-vs-reverse-shell"
                  ],
                  "layout": "single",
                  "disableZoom": true,
                  "hideSummary": true
                },
                {
                  "type": "paragraph",
                  "text": "**Inbound:** Traffic entering a host."
                },
                {
                  "type": "paragraph",
                  "text": "**Outbound:** Traffic leaving a host."
                },
                {
                  "type": "paragraph",
                  "text": "Connection direction matters because firewall rules may treat inbound and outbound connections differently. Once a TCP connection is established, communication is bidirectional."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "exploitation",
      "shortTitle": "08. Exploitation, Jobs & Sessions",
      "title": "08. Exploitation, Jobs & Sessions",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "sub-sections",
          "sections": [
            {
              "id": "part-exploitation-jobs-sessions",
              "label": "Exploitation, Jobs and Sessions",
              "shortLabel": "Exploitation, Jobs and Sessions",
              "title": "Exploitation, Jobs and Sessions",
              "intro": "A module can run in the foreground or as a background job. A session is a separate interaction channel, such as a shell or Meterpreter.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "subheading",
                  "text": "Foreground vs. Background Execution"
                },
                {
                  "type": "comparison-table",
                  "id": "msf-execution-state",
                  "columns": [
                    "Console term",
                    "Meaning"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "exploit",
                        "Foreground execution. The console waits for the module to finish."
                      ]
                    },
                    {
                      "cells": [
                        "exploit -j",
                        "A background job. The console can accept other commands while the job runs."
                      ]
                    },
                    {
                      "cells": [
                        "Session",
                        "The framework has an established connection to a remote system."
                      ]
                    }
                  ]
                },
                {
                  "type": "paragraph",
                  "text": "Job IDs and session IDs are independent. A job can be running even when the sessions list is empty."
                },
                {
                  "type": "subheading",
                  "text": "Jobs vs. Sessions"
                },
                {
                  "type": "subheading",
                  "text": "Jobs and Sessions Management"
                },
                {
                  "type": "comparison-table",
                  "id": "jobs-session-management",
                  "columns": [
                    "Command",
                    "Purpose"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "jobs",
                        "List framework background jobs."
                      ]
                    },
                    {
                      "cells": [
                        "sessions",
                        "List established sessions."
                      ]
                    },
                    {
                      "cells": [
                        "sessions -i 1",
                        "Select session 1. Use an ID from the session list."
                      ]
                    },
                    {
                      "cells": [
                        "background",
                        "Return from Meterpreter to msfconsole while keeping the session open."
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "id": "part-exploit-no-session",
              "label": "Exploit Completed but No Session",
              "shortLabel": "Exploit Completed but No Session",
              "title": "Exploit Completed but No Session",
              "intro": "A completion message does not prove that payload execution or session creation succeeded.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "paragraph",
                  "text": "Read the saved Wireshark capture in timestamp order alongside the console output. Record the last exchange the capture actually shows. If the transcript ends without a session, record that outcome as unconfirmed access."
                },
                {
                  "type": "paragraph",
                  "text": "A local Kali firewall can affect the traffic you see. A matching firewall log entry is evidence of a block. Silence in the capture alone does not identify the cause."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "meterpreter",
      "shortTitle": "09. Meterpreter",
      "title": "09. Meterpreter",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "sub-sections",
          "sections": [
            {
              "id": "part-mental-model",
              "label": "What is Meterpreter?",
              "shortLabel": "What is Meterpreter?",
              "title": "What is Meterpreter?",
              "intro": "Meterpreter is a payload that provides an advanced, interactive environment for working with a target system, rather than being limited to a traditional command shell.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "paragraph",
                  "text": "It is part of the Metasploit Framework and supports additional capabilities through extensions."
                },
                {
                  "type": "paragraph",
                  "text": "**Meterpreter is not an exploit itself, and obtaining a Meterpreter session does not necessarily mean obtaining Administrator or SYSTEM privileges.**"
                }
              ]
            },
            {
              "id": "part-command-context",
              "label": "Understanding Command Context",
              "shortLabel": "Understanding Command Context",
              "title": "Understanding Command Context",
              "intro": "Always check your current prompt before executing a command.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "comparison-table",
                  "id": "session-contexts",
                  "columns": [
                    "Prompt",
                    "Context",
                    "Purpose"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "kali@kali:~$",
                        "Local Terminal",
                        "Local operating-system commands."
                      ]
                    },
                    {
                      "cells": [
                        "msf6 >",
                        "Metasploit Console",
                        "Modules, payloads, handlers, jobs and sessions."
                      ]
                    },
                    {
                      "cells": [
                        "meterpreter >",
                        "Meterpreter",
                        "Meterpreter commands."
                      ]
                    },
                    {
                      "cells": [
                        "C:\\Windows\\System32>",
                        "Remote Shell",
                        "Native Windows commands."
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "id": "part-session-basics",
              "label": "Meterpreter Session Management",
              "shortLabel": "Meterpreter Session Management",
              "title": "Meterpreter Session Management",
              "intro": "A session is an established communication channel. Metasploit assigns each session a unique ID, allowing multiple sessions to be managed independently.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "comparison-table",
                  "id": "essential-session-commands",
                  "columns": [
                    "Command",
                    "Context",
                    "Description"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "sessions",
                        "Metasploit",
                        "List existing sessions."
                      ]
                    },
                    {
                      "cells": [
                        "sessions -l",
                        "Metasploit",
                        "Explicitly list sessions."
                      ]
                    },
                    {
                      "cells": [
                        "sessions -i 1",
                        "Metasploit",
                        "Interact with session 1."
                      ]
                    },
                    {
                      "cells": [
                        "background",
                        "Meterpreter",
                        "Return to Metasploit without terminating the session."
                      ]
                    },
                    {
                      "cells": [
                        "sessions -u 1",
                        "Metasploit",
                        "Attempt to upgrade shell session 1 to Meterpreter."
                      ]
                    },
                    {
                      "cells": [
                        "sessions -k 1",
                        "Metasploit",
                        "Terminate session 1."
                      ]
                    },
                    {
                      "cells": [
                        "exit",
                        "Meterpreter",
                        "Terminate the current session."
                      ]
                    }
                  ]
                },
                {
                  "type": "paragraph",
                  "text": "Session IDs are assigned dynamically. Replace `1` with the actual session ID."
                },
                {
                  "type": "paragraph",
                  "text": "**Backgrounding vs. Terminating:** Backgrounding keeps the session open while allowing you to continue working in Metasploit."
                },
                {
                  "type": "paragraph",
                  "text": "**Session Upgrade vs. Privilege Escalation:** Upgrading a session provides a more capable interaction environment, not necessarily higher privileges."
                }
              ]
            },
            {
              "id": "part-meterpreter-payloads",
              "label": "Basic Meterpreter Commands",
              "shortLabel": "Basic Meterpreter Commands",
              "title": "Basic Meterpreter Commands",
              "intro": "",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "comparison-table",
                  "id": "msf-meterpreter-commands",
                  "columns": [
                    "Category",
                    "Command",
                    "Description"
                  ],
                  "rows": [
                    {
                      "cells": [
                        "General",
                        "help",
                        "Display available commands."
                      ]
                    },
                    {
                      "cells": [
                        "System",
                        "sysinfo",
                        "Display system information."
                      ]
                    },
                    {
                      "cells": [
                        "System",
                        "getuid",
                        "Display the current security identity."
                      ]
                    },
                    {
                      "cells": [
                        "Process",
                        "getpid",
                        "Display the current process ID."
                      ]
                    },
                    {
                      "cells": [
                        "Process",
                        "ps",
                        "List running processes."
                      ]
                    },
                    {
                      "cells": [
                        "Filesystem",
                        "pwd",
                        "Display the current directory."
                      ]
                    },
                    {
                      "cells": [
                        "Filesystem",
                        "ls",
                        "List directory contents."
                      ]
                    },
                    {
                      "cells": [
                        "Filesystem",
                        "cd",
                        "Change the current directory."
                      ]
                    },
                    {
                      "cells": [
                        "Network",
                        "ipconfig",
                        "Display network interfaces."
                      ]
                    },
                    {
                      "cells": [
                        "Shell",
                        "shell",
                        "Open the operating system's command shell."
                      ]
                    }
                  ],
                  "codeColumn": 1
                },
                {
                  "type": "paragraph",
                  "text": "Command availability depends on the operating system, Meterpreter implementation, and loaded extensions."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "post-exploitation",
      "shortTitle": "10. Post-Exploitation",
      "title": "10. Post-Exploitation",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "sub-sections",
          "sections": [
            {
              "id": "part-private-modules",
              "label": "External Modules",
              "shortLabel": "External Modules",
              "title": "External Modules",
              "intro": "An external module extends the framework with functionality outside its built-in library. It might be a module your team maintains or one published by a third party.",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "subheading",
                  "text": "Source Review and Framework Compatibility"
                },
                {
                  "type": "paragraph",
                  "text": "External modules run with the privileges of the console user. Before trusting one, review its source, confirm who maintains it and check which framework versions it supports."
                },
                {
                  "type": "context-links",
                  "links": [
                    {
                      "label": "How to interpret a SearchSploit result",
                      "href": "/notes/security/vulnerability-management/understanding-cve/#part-research-sources"
                    }
                  ]
                }
              ]
            },
            {
              "id": "part-post-exploitation-extensions",
              "label": "Post-Exploitation with Metasploit",
              "shortLabel": "Post-Exploitation with Metasploit",
              "title": "Post-Exploitation with Metasploit",
              "intro": "",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "context-links",
                  "links": [
                    {
                      "label": "Post-Exploitation with Metasploit",
                      "href": "/notes/security/post-exploitation/metasploit/"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "related-articles",
      "shortTitle": "11. Related Study Notes",
      "title": "11. Related Study Notes",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "sub-sections",
          "sections": [
            {
              "id": "part-related-links",
              "label": "Continue studying",
              "shortLabel": "Continue studying",
              "title": "Continue studying",
              "intro": "",
              "diagramIds": [],
              "blocks": [
                {
                  "type": "context-links",
                  "links": [
                    {
                      "label": "MSFVenom",
                      "href": "/notes/security/msfvenom/basics/"
                    },
                    {
                      "label": "Callback Execution",
                      "href": "/notes/security/meterpreter/callback-execution/"
                    },
                    {
                      "label": "Loader Concepts",
                      "href": "/notes/security/meterpreter/loader-analysis/"
                    },
                    {
                      "label": "Pivoting & Lateral Movement",
                      "href": "/notes/security/post-exploitation/pivoting-lateral-movement/"
                    },
                    {
                      "label": "SearchSploit",
                      "href": "/notes/security/vulnerability-management/understanding-cve/#part-research-sources"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "inspectors": {
    "service-smb": {
      "id": "service-smb",
      "label": "SMB",
      "category": "Concept",
      "anchorSectionId": "service-enumeration",
      "shortDefinition": "Dialect, operating system and domain.",
      "details": [
        "An SMB response may identify supported dialects and disclose an OS or domain. Compare the reported dialects with your approved protocol versions."
      ]
    },
    "service-ssh": {
      "id": "service-ssh",
      "label": "SSH",
      "category": "Concept",
      "anchorSectionId": "service-enumeration",
      "shortDefinition": "Protocol version and cryptography.",
      "details": [
        "The identification string gives the SSH version. Key exchange and authentication negotiation can separately reveal algorithms and methods such as public key or password."
      ]
    },
    "service-ftp": {
      "id": "service-ftp",
      "label": "FTP",
      "category": "Concept",
      "anchorSectionId": "service-enumeration",
      "shortDefinition": "Anonymous access and TLS.",
      "details": [
        "A greeting may identify the server. Anonymous login and TLS support require separate checks. Use their results to assess file exposure and cleartext transfers."
      ]
    },
    "service-smtp": {
      "id": "service-smtp",
      "label": "SMTP",
      "category": "Concept",
      "anchorSectionId": "service-enumeration",
      "shortDefinition": "Authentication and STARTTLS.",
      "details": [
        "Advertised SMTP capabilities can include STARTTLS and authentication mechanisms such as LOGIN or PLAIN. A banner alone cannot confirm whether TLS is required."
      ]
    },
    "service-imap": {
      "id": "service-imap",
      "label": "IMAP",
      "category": "Concept",
      "anchorSectionId": "service-enumeration",
      "shortDefinition": "Mailbox capabilities and authentication.",
      "details": [
        "Capability responses can describe mailbox features, TLS and authentication mechanisms, including OAuth. These settings help assess how mailbox access is protected."
      ]
    },
    "service-pop3": {
      "id": "service-pop3",
      "label": "POP3",
      "category": "Concept",
      "anchorSectionId": "service-enumeration",
      "shortDefinition": "Authentication and transport security.",
      "details": [
        "Server responses can report authentication methods such as USER/PASS or APOP. Check TLS separately when assessing protection for credentials and retrieved mail."
      ]
    },
    "service-http": {
      "id": "service-http",
      "label": "HTTP",
      "category": "Concept",
      "anchorSectionId": "service-enumeration",
      "shortDefinition": "Server headers and methods.",
      "details": [
        "Headers may name Apache or Nginx. Advertised methods can include GET, POST, PUT or DELETE. Whether a user can perform a particular action depends on access controls."
      ]
    },
    "module-types": {
      "id": "module-types",
      "label": "Module types",
      "category": "Concept",
      "anchorSectionId": "fundamentals",
      "shortDefinition": "A module packages one kind of task in the framework.",
      "details": [
        "Use `search type:auxiliary` to narrow the catalog to supporting modules such as version scanners.",
        "Encoders change how bytes are represented. Encoding is not encryption and does not guarantee detection bypass.",
        "Post modules need an established session."
      ]
    },
    "database-initialization": {
      "id": "database-initialization",
      "label": "Database initialization",
      "category": "Command",
      "anchorSectionId": "database",
      "shortDefinition": "`msfdb init` creates the PostgreSQL user, database schema and connection configuration.",
      "details": [
        "On the Kali package, check the PostgreSQL service and `sudo msfdb status`. Start the service if it is stopped and initialize only if the database has never been configured.",
        "`sudo systemctl enable postgresql` schedules the service for startup at boot. The `--now` flag starts it immediately as well.",
        "If `db_status` shows no connection, inspect the running service and the connection configuration for your console user."
      ],
      "securityNote": "`msfdb reinit` can remove existing database records. Back up records you need before resetting the database."
    },
    "lhost": {
      "id": "lhost",
      "label": "LHOST",
      "category": "Directive",
      "anchorSectionId": "module-options",
      "shortDefinition": "The local-side address used by modules that expose this field.",
      "details": [
        "For a callback, the remote system needs a route to the address. A loopback address is local to its own host."
      ]
    },
    "lport": {
      "id": "lport",
      "label": "LPORT",
      "category": "Directive",
      "anchorSectionId": "module-options",
      "shortDefinition": "The local-side port a module uses for a listener or callback, where applicable.",
      "details": [
        "Review the option description with `show options`. A local listener can fail to bind if the port is already in use."
      ]
    },
    "rhost": {
      "id": "rhost",
      "label": "RHOST",
      "category": "Directive",
      "anchorSectionId": "module-options",
      "shortDefinition": "The remote host when the module exposes a singular host field.",
      "details": [
        "Check `show options` to see whether the module declares `RHOST` or `RHOSTS`."
      ]
    },
    "rhosts": {
      "id": "rhosts",
      "label": "RHOSTS",
      "category": "Directive",
      "anchorSectionId": "module-options",
      "shortDefinition": "The remote target or set of targets accepted by the selected module.",
      "details": [
        "Depending on the module, this field can represent one address, several addresses or a range."
      ]
    },
    "rport": {
      "id": "rport",
      "label": "RPORT",
      "category": "Directive",
      "anchorSectionId": "module-options",
      "shortDefinition": "The port on the remote host where the module expects a service.",
      "details": [
        "A service can use a different port from its registered default."
      ]
    },
    "ports": {
      "id": "ports",
      "label": "PORTS",
      "category": "Directive",
      "anchorSectionId": "module-options",
      "shortDefinition": "The set of ports probed by a port scanner.",
      "details": [
        "A port list contains individual numbers. A range includes the ports between its two endpoints."
      ]
    },
    "threads": {
      "id": "threads",
      "label": "THREADS",
      "category": "Directive",
      "anchorSectionId": "module-options",
      "shortDefinition": "The number of scanner jobs the module can handle concurrently.",
      "details": [
        "Higher concurrency can increase traffic and load. Use the module default when checking behavior on one lab host."
      ]
    }
  }
};
