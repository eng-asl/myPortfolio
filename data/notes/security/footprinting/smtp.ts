import type { SecurityNoteEntry } from "@/types/security-notes";

export const smtpNote: SecurityNoteEntry = {
  "folderSlug": "footprinting",
  "folderTitle": "Footprinting",
  "publishedAt": "2026-11-30",
  "updatedAt": "2026-12-01",
  "difficulty": "Core Service",
  "protocolBadge": "TCP/IP Application Layer",
  "diagrams": [
    {
      "id": "smtp-mail-flow",
      "figLabel": "Visual guide",
      "partId": "fundamentals",
      "title": "How an email reaches its recipient",
      "summary": "Submission, server-to-server relay, and local delivery are distinct stages. IMAP or POP3 reads the delivered message.",
      "keyPoints": [
        "Submission, server-to-server relay, and local delivery are distinct stages. IMAP or POP3 reads the delivered message."
      ],
      "imageSrc": "/media/notes/security/footprinting/smtp/smtp-mail-flow.svg",
      "mobileImageSrc": "/media/notes/security/footprinting/smtp/smtp-mail-flow-mobile.svg",
      "swapPath": "public/media/notes/security/footprinting/smtp/smtp-mail-flow.svg",
      "alt": "White diagram showing submission on TCP 587 with STARTTLS or 465 with implicit TLS, relay on TCP 25, local delivery, and recipient access using IMAP or POP3."
    }
  ],
  "inspectors": {},
  "slug": "smtp",
  "title": "SMTP (Simple Mail Transfer Protocol)",
  "summary": "A compact SMTP field reference for service discovery, TLS, EHLO capabilities, manual mail sessions, response codes, and relay risks.",
  "readingTime": 6,
  "tags": [
    "Security",
    "Footprinting",
    "SMTP",
    "Email",
    "TLS",
    "Enumeration"
  ],
  "ports": "TCP 25 / 465 / 587",
  "daemon": "Postfix / Exim / OpenSMTPD",
  "quickFacts": [
    {
      "label": "Purpose",
      "value": "Send and relay outgoing email."
    },
    {
      "label": "Discovery",
      "value": "Banner, EHLO capabilities, and TLS."
    },
    {
      "label": "Transport",
      "value": "465: implicit TLS. 587: STARTTLS."
    },
    {
      "label": "Lab scope",
      "value": "Controlled sender and recipient addresses."
    }
  ],
  "parts": [
    {
      "id": "fundamentals",
      "indexLabel": "01",
      "shortTitle": "Fundamentals",
      "title": "Fundamentals",
      "intro": "SMTP is an application-layer, text-based protocol for sending and relaying outgoing email.",
      "diagramIds": [
        "smtp-mail-flow"
      ],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Examples use the fictional lab host mail.lab.example at 192.0.2.25. Replace it with your authorized target; use only controlled accounts and messages."
        },
        {
          "type": "context-links",
          "links": [
            {
              "label": "IMAP & POP3: mailbox access and retrieval",
              "href": "/notes/security/footprinting/imap-pop3/"
            }
          ]
        },
        {
          "type": "diagram-embed",
          "diagramIds": [
            "smtp-mail-flow"
          ],
          "layout": "single",
          "hideSummary": true
        }
      ],
      "takeaway": "SMTP sends outgoing messages; IMAP and POP3 provide access to the recipient's mailbox."
    },
    {
      "id": "ports",
      "indexLabel": "02",
      "shortTitle": "Ports & TLS",
      "title": "Ports & Encryption",
      "intro": "Separate server relay from client submission when interpreting an exposed port.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "comparison-table",
          "id": "smtp-ports",
          "title": "SMTP ports",
          "columns": [
            "Port",
            "Purpose",
            "Encryption"
          ],
          "rows": [
            {
              "cells": [
                "TCP 25",
                "Server-to-server mail relay",
                "Plaintext or STARTTLS, according to policy."
              ]
            },
            {
              "cells": [
                "TCP 465",
                "Client submission (submissions)",
                "Implicit TLS."
              ]
            },
            {
              "cells": [
                "TCP 587",
                "Client submission",
                "Usually STARTTLS; authenticate only after TLS."
              ]
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "Implicit TLS starts with the TCP connection; STARTTLS upgrades an existing plaintext session (called STLS in POP3). Inspect the certificate subject, SANs, issuer, expiry, and negotiated TLS version; organization details are useful only when present and trustworthy."
        }
      ],
      "takeaway": "TCP 25 is used for relay; 587 upgrades with STARTTLS, while 465 starts with TLS."
    },
    {
      "id": "enumeration",
      "indexLabel": "03",
      "shortTitle": "Enumeration",
      "title": "Footprinting & Enumeration",
      "intro": "Start with service identification, then inspect advertised features before authenticating.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "terminal",
          "terminal": {
            "id": "smtp-scan",
            "title": "Discover SMTP services",
            "environment": "LINUX",
            "caption": "Record open ports, service/version hints, hostname, and script output. Certificate and capability details depend on which scripts run.",
            "copyCommand": "nmap -sV -sC -p25,465,587 192.0.2.25",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "nmap -sV -sC -p25,465,587 192.0.2.25"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "smtp-capabilities-scan",
            "title": "Enumerate SMTP capabilities",
            "environment": "LINUX",
            "caption": "Look for EHLO extensions such as SIZE, AUTH, and STARTTLS; compare results across relay and submission ports.",
            "copyCommand": "nmap -sV -p25,465,587 --script smtp-commands,ssl-cert 192.0.2.25",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "nmap -sV -p25,465,587 --script smtp-commands,ssl-cert 192.0.2.25"
              }
            ]
          }
        },
        {
          "type": "paragraph",
          "text": "Capture the 220 banner, send EHLO lab.example, and save the 250 capability lines. AUTH may appear only after TLS; after a STARTTLS upgrade, send EHLO again. A banner is a clue, not proof of an exact software build."
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "smtp-metasploit-version",
            "title": "Identify SMTP with Metasploit",
            "environment": "MSFCONSOLE",
            "caption": "Module options determine the supported port and TLS behavior. Review the options before running the scanner against the isolated lab host.",
            "lines": [
              {
                "kind": "command",
                "prompt": "msf6 >",
                "text": "use auxiliary/scanner/smtp/smtp_version"
              },
              {
                "kind": "command",
                "prompt": "msf6 auxiliary(scanner/smtp/smtp_version) >",
                "text": "set RHOSTS 192.168.56.101"
              },
              {
                "kind": "command",
                "prompt": "msf6 auxiliary(scanner/smtp/smtp_version) >",
                "text": "show options"
              },
              {
                "kind": "command",
                "prompt": "msf6 auxiliary(scanner/smtp/smtp_version) >",
                "text": "show missing"
              },
              {
                "kind": "command",
                "prompt": "msf6 auxiliary(scanner/smtp/smtp_version) >",
                "text": "run"
              }
            ]
          }
        },
        {
          "type": "context-links",
          "links": [
            {
              "label": "Open the Metasploit Framework reference",
              "href": "/notes/security/metasploit/framework/"
            }
          ]
        }
      ],
      "takeaway": "Record the greeting and EHLO extensions, then compare capabilities before and after TLS."
    },
    {
      "id": "connections",
      "indexLabel": "04",
      "shortTitle": "Connections",
      "title": "Connection Methods",
      "intro": "Use plaintext for banner inspection; choose an encrypted session before credentials or message content.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "terminal",
          "terminal": {
            "id": "smtp-plain",
            "title": "Plaintext banner on port 25",
            "environment": "LINUX",
            "caption": "Look for 220, then issue EHLO lab.example and QUIT. If the server requires CRLF, use a compatible Netcat CRLF option or send commands with printf 'EHLO lab.example\\r\\nQUIT\\r\\n' | nc 192.0.2.25 25.",
            "copyCommand": "nc 192.0.2.25 25",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "nc 192.0.2.25 25"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "smtp-tls",
            "title": "Implicit TLS on port 465",
            "environment": "LINUX",
            "caption": "TLS starts immediately; wait for the SMTP greeting, then send EHLO.",
            "copyCommand": "openssl s_client -connect 192.0.2.25:465 -servername mail.lab.example -crlf -quiet",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "openssl s_client -connect 192.0.2.25:465 -servername mail.lab.example -crlf -quiet"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "smtp-starttls",
            "title": "STARTTLS on port 587",
            "environment": "LINUX",
            "caption": "OpenSSL performs the TLS upgrade. Send EHLO again to inspect capabilities inside TLS.",
            "copyCommand": "openssl s_client -starttls smtp -connect 192.0.2.25:587 -servername mail.lab.example -crlf -quiet",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "openssl s_client -starttls smtp -connect 192.0.2.25:587 -servername mail.lab.example -crlf -quiet"
              }
            ]
          }
        },
        {
          "type": "paragraph",
          "text": "OpenSSL: -crlf sends the line endings expected by mail protocols; -servername supplies TLS SNI. These diagnostic sessions do not enforce certificate verification: add -verify_return_error -verify_hostname mail.lab.example -CAfile ./lab-ca.pem to validate against your lab CA."
        }
      ],
      "takeaway": "Choose the connection method that matches the port and verify TLS before authentication."
    },
    {
      "id": "commands",
      "indexLabel": "05",
      "shortTitle": "Commands",
      "title": "Essential Protocol Commands",
      "intro": "Issue commands interactively and wait for each response before continuing.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "comparison-table",
          "id": "smtp-commands",
          "title": "SMTP command reference",
          "columns": [
            "Command",
            "Purpose / what to look for"
          ],
          "rows": [
            {
              "cells": [
                "HELO lab.example",
                "Identify the client using basic SMTP."
              ]
            },
            {
              "cells": [
                "EHLO lab.example",
                "Identify the client and request extended capabilities (250 lines)."
              ]
            },
            {
              "cells": [
                "MAIL FROM:<sender@lab.example>",
                "Set the envelope sender; separate from the visible From header."
              ]
            },
            {
              "cells": [
                "RCPT TO:<recipient@lab.example>",
                "Set the envelope recipient; inspect acceptance or rejection."
              ]
            },
            {
              "cells": [
                "DATA",
                "Request message entry; wait for 354 before sending headers/body."
              ]
            },
            {
              "cells": [
                "RSET",
                "Discard the current mail transaction without disconnecting."
              ]
            },
            {
              "cells": [
                "QUIT",
                "End the session; normally receives 221."
              ]
            }
          ]
        },
        {
          "type": "comparison-table",
          "id": "smtp-codes",
          "title": "Important response codes",
          "columns": [
            "Code",
            "Meaning"
          ],
          "rows": [
            {
              "cells": [
                "220",
                "Service ready."
              ]
            },
            {
              "cells": [
                "250",
                "Requested action accepted; after DATA, queued/accepted, not proof of final delivery."
              ]
            },
            {
              "cells": [
                "354",
                "Ready for message headers and body."
              ]
            },
            {
              "cells": [
                "550",
                "Permanent rejection; reason may be mailbox, policy, or relay restrictions."
              ]
            }
          ]
        }
      ],
      "takeaway": "The envelope identifies routing addresses; DATA carries the message headers and body."
    },
    {
      "id": "workflow",
      "indexLabel": "06",
      "shortTitle": "Workflow",
      "title": "Practical Workflow",
      "intro": "Walk through discovery, encrypted interaction, and a controlled delivery test.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Discover Ports → Identify Service & Version → Inspect TLS & Capabilities → Connect → Interact → Record Findings"
        },
        {
          "type": "comparison-table",
          "id": "mail-tools",
          "title": "Tool selection",
          "columns": [
            "Tool",
            "Use"
          ],
          "rows": [
            {
              "cells": [
                "Nmap",
                "Discover ports, identify services, and enumerate capabilities."
              ]
            },
            {
              "cells": [
                "Netcat",
                "Read plaintext banners and issue commands without credentials."
              ]
            },
            {
              "cells": [
                "OpenSSL",
                "Inspect TLS and interact through an encrypted connection."
              ]
            },
            {
              "cells": [
                "cURL",
                "List mailboxes or retrieve a lab message with a password prompt."
              ]
            }
          ]
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "smtp-session",
            "title": "Controlled SMTP session",
            "environment": "SMTP",
            "caption": "Run line by line after connecting to an isolated lab server configured to accept this test. Wait for 250 at envelope steps and 354 before entering message data; submission servers commonly require authentication first.",
            "copyCommand": "EHLO lab.example\nMAIL FROM:<sender@lab.example>\nRCPT TO:<recipient@lab.example>\nDATA\nFrom: sender@lab.example\nTo: recipient@lab.example\nSubject: SMTP Test\n\nThis is a test message.\n.\nQUIT",
            "lines": [
              {
                "kind": "command",
                "prompt": ">",
                "text": "EHLO lab.example"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "MAIL FROM:<sender@lab.example>"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "RCPT TO:<recipient@lab.example>"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "DATA"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "From: sender@lab.example"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "To: recipient@lab.example"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "Subject: SMTP Test"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": ""
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "This is a test message."
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "."
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "QUIT"
              }
            ]
          }
        },
        {
          "type": "paragraph",
          "text": "Keep the blank line between headers and body. A single period on its own line ends DATA; wait for the final 250 before QUIT, then confirm receipt in the controlled mailbox."
        },
        {
          "type": "paragraph",
          "text": "Record the port, banner, TLS result, EHLO extensions, envelope responses, and final queue response. Local recipient acceptance alone does not establish an open relay."
        }
      ],
      "takeaway": "Discover, inspect TLS, connect, then follow each server reply through a controlled session."
    },
    {
      "id": "risks",
      "indexLabel": "07",
      "shortTitle": "Risks",
      "title": "Dangerous Settings & Security Risks",
      "intro": "Record the observed behavior and affected configuration; do not infer a vulnerability from a product name alone.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "risk-list",
          "title": "SMTP risk checklist",
          "items": [
            "Open relay: accepting unauthorized third-party relay can enable spam. Review relay restrictions; any delivery check must use controlled domains and recipients.",
            "Email spoofing: SMTP envelope acceptance does not validate the visible From header. Review sender restrictions and SPF, DKIM, and DMARC policy together.",
            "Plaintext authentication: credentials can be observed when AUTH is allowed without TLS; base64 encoding is not encryption.",
            "Outdated software: match the installed package and vendor backports against advisories, rather than trusting the banner alone.",
            "CVE-2020-7247: historical OpenSMTPD remote code execution through address handling. Relevant only to affected releases and configurations; verify vendor patch status."
          ]
        }
      ],
      "takeaway": "Relay policy, sender identity, transport security, and daemon patch status are separate checks."
    }
  ],
  "authorAttributionNote": "Examples use fictional lab hosts and controlled accounts for authorized testing.",
  "references": [
    {
      "label": "SMTP: RFC 5321",
      "href": "https://www.rfc-editor.org/rfc/rfc5321"
    },
    {
      "label": "Mail submission/access TLS: RFC 8314",
      "href": "https://www.rfc-editor.org/rfc/rfc8314"
    },
    {
      "label": "OpenSSL s_client",
      "href": "https://docs.openssl.org/3.6/man1/openssl-s_client/"
    },
    {
      "label": "Nmap smtp-commands",
      "href": "https://nmap.org/nsedoc/scripts/smtp-commands.html"
    },
    {
      "label": "CVE-2020-7247: Debian security tracker",
      "href": "https://security-tracker.debian.org/tracker/CVE-2020-7247"
    }
  ]
};
