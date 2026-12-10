import type { SecurityNoteEntry } from "@/types/security-notes";

export const imapPop3Note: SecurityNoteEntry = {
  "folderSlug": "footprinting",
  "folderTitle": "Footprinting",
  "publishedAt": "2026-11-30",
  "updatedAt": "2026-12-01",
  "difficulty": "Core Service",
  "protocolBadge": "TCP/IP Application Layer",
  "diagrams": [
    {
      "id": "imap-pop3-mail-access",
      "figLabel": "Visual guide",
      "partId": "fundamentals",
      "title": "Synchronize with IMAP, retrieve with POP3",
      "summary": "IMAP shares mailbox state across devices. POP3 downloads messages; deletion remains a separate action.",
      "keyPoints": [
        "IMAP shares mailbox state across devices. POP3 downloads messages; deletion remains a separate action."
      ],
      "imageSrc": "/media/notes/security/footprinting/imap-pop3/imap-pop3-mail-access.svg",
      "mobileImageSrc": "/media/notes/security/footprinting/imap-pop3/imap-pop3-mail-access-mobile.svg",
      "swapPath": "public/media/notes/security/footprinting/imap-pop3/imap-pop3-mail-access.svg",
      "alt": "White diagram contrasting IMAP synchronization on 993 or STARTTLS on 143 with POP3 retrieval on 995 or STLS on 110. Retrieval does not automatically delete messages."
    }
  ],
  "inspectors": {},
  "slug": "imap-pop3",
  "title": "IMAP & POP3 (Mail Access Protocols)",
  "summary": "Practical IMAP and POP3 footprinting notes: ports, TLS, capabilities, mailbox enumeration, message retrieval, and Dovecot authentication risks.",
  "readingTime": 9,
  "tags": [
    "Security",
    "Footprinting",
    "IMAP",
    "POP3",
    "Dovecot",
    "Email",
    "TLS",
    "Enumeration"
  ],
  "ports": "TCP 143 / 993 / 110 / 995",
  "daemon": "Dovecot / Courier",
  "quickFacts": [
    {
      "label": "IMAP",
      "value": "Access and synchronize server mailboxes."
    },
    {
      "label": "POP3",
      "value": "Retrieve messages for local storage."
    },
    {
      "label": "TLS",
      "value": "993 / 995 implicit; 143 STARTTLS / 110 STLS."
    },
    {
      "label": "Read-only IMAP",
      "value": "EXAMINE + BODY.PEEK[] preserve read state."
    }
  ],
  "parts": [
    {
      "id": "fundamentals",
      "indexLabel": "01",
      "shortTitle": "Fundamentals",
      "title": "Fundamentals",
      "intro": "IMAP and POP3 access incoming mail; SMTP handles sending.",
      "diagramIds": [
        "imap-pop3-mail-access"
      ],
      "blocks": [
        {
          "type": "paragraph",
          "text": "IMAP (Internet Message Access Protocol) manages messages and folders on a remote mail server and synchronizes mailbox state across devices."
        },
        {
          "type": "paragraph",
          "text": "POP3 (Post Office Protocol Version 3) retrieves messages for local storage. It does not provide full two-way mailbox synchronization, and retrieval does not itself delete messages."
        },
        {
          "type": "comparison-table",
          "id": "mail-comparison",
          "title": "Mail protocols at a glance",
          "columns": [
            "Feature",
            "SMTP",
            "IMAP",
            "POP3"
          ],
          "rows": [
            {
              "cells": [
                "Main function",
                "Send / relay",
                "Access / synchronize",
                "Retrieve / download"
              ]
            },
            {
              "cells": [
                "Standard ports",
                "25, 587",
                "143",
                "110"
              ]
            },
            {
              "cells": [
                "Implicit TLS",
                "465",
                "993",
                "995"
              ]
            },
            {
              "cells": [
                "TLS upgrade",
                "STARTTLS",
                "STARTTLS",
                "STLS"
              ]
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "Examples use the fictional lab host mail.lab.example at 192.0.2.25. Replace it with your authorized target; use only controlled accounts and messages."
        },
        {
          "type": "context-links",
          "links": [
            {
              "label": "SMTP: sending, relay, and submission",
              "href": "/notes/security/footprinting/smtp/"
            }
          ]
        },
        {
          "type": "diagram-embed",
          "diagramIds": [
            "imap-pop3-mail-access"
          ],
          "layout": "single",
          "hideSummary": true
        }
      ],
      "takeaway": "IMAP synchronizes server mailbox state; POP3 retrieves messages for local use."
    },
    {
      "id": "ports",
      "indexLabel": "02",
      "shortTitle": "Ports & TLS",
      "title": "Ports & Encryption",
      "intro": "Identify the transport before sending authentication commands.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "comparison-table",
          "id": "access-ports",
          "title": "IMAP & POP3 ports",
          "columns": [
            "Port",
            "Protocol",
            "Encryption"
          ],
          "rows": [
            {
              "cells": [
                "TCP 143",
                "IMAP",
                "Plaintext / STARTTLS"
              ]
            },
            {
              "cells": [
                "TCP 993",
                "IMAP",
                "Implicit TLS"
              ]
            },
            {
              "cells": [
                "TCP 110",
                "POP3",
                "Plaintext / STLS"
              ]
            },
            {
              "cells": [
                "TCP 995",
                "POP3",
                "Implicit TLS"
              ]
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "Implicit TLS starts with the TCP connection; STARTTLS upgrades an existing plaintext session (called STLS in POP3). Inspect the certificate subject, SANs, issuer, expiry, and negotiated TLS version; organization details are useful only when present and trustworthy."
        }
      ],
      "takeaway": "Use 993 and 995 for implicit TLS, or upgrade 143 with STARTTLS and 110 with STLS."
    },
    {
      "id": "enumeration",
      "indexLabel": "03",
      "shortTitle": "Enumeration",
      "title": "Footprinting & Enumeration",
      "intro": "Enumerate IMAP and POP3 separately, then compare their hostname, TLS, and authentication evidence.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "terminal",
          "terminal": {
            "id": "imap-scan",
            "title": "Discover IMAP",
            "environment": "LINUX",
            "caption": "Look for IMAP version, server banner, capability output, and any certificate details.",
            "copyCommand": "nmap -sV -sC -p143,993 192.0.2.25",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "nmap -sV -sC -p143,993 192.0.2.25"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "pop3-scan",
            "title": "Discover POP3",
            "environment": "LINUX",
            "caption": "Record the POP3 banner, version hints, TLS support, and script output.",
            "copyCommand": "nmap -sV -sC -p110,995 192.0.2.25",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "nmap -sV -sC -p110,995 192.0.2.25"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "mail-capabilities",
            "title": "Request capabilities and certificates",
            "environment": "LINUX",
            "caption": "Look for IMAP AUTH mechanisms, LOGINDISABLED or STARTTLS, and POP3 SASL or STLS. Capabilities may change after TLS or authentication.",
            "copyCommand": "nmap -sV -p110,143,993,995 --script imap-capabilities,pop3-capabilities,ssl-cert 192.0.2.25",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "nmap -sV -p110,143,993,995 --script imap-capabilities,pop3-capabilities,ssl-cert 192.0.2.25"
              }
            ]
          }
        },
        {
          "type": "paragraph",
          "text": "Certificate names may reveal a mail hostname; banners and capabilities may suggest the implementation. Mailbox names, message headers, senders, recipients, and content require an authorized account; capture only the lab evidence you need."
        },
        {
          "type": "paragraph",
          "text": "Module options determine the supported port and TLS behavior. Review the options for each scanner before running it against the isolated lab host."
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "imap-metasploit-version",
            "title": "Identify IMAP with Metasploit",
            "environment": "MSFCONSOLE",
            "lines": [
              {
                "kind": "command",
                "prompt": "msf6 >",
                "text": "use auxiliary/scanner/imap/imap_version"
              },
              {
                "kind": "command",
                "prompt": "msf6 auxiliary(scanner/imap/imap_version) >",
                "text": "set RHOSTS 192.168.56.101"
              },
              {
                "kind": "command",
                "prompt": "msf6 auxiliary(scanner/imap/imap_version) >",
                "text": "show options"
              },
              {
                "kind": "command",
                "prompt": "msf6 auxiliary(scanner/imap/imap_version) >",
                "text": "show missing"
              },
              {
                "kind": "command",
                "prompt": "msf6 auxiliary(scanner/imap/imap_version) >",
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
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "pop3-metasploit-version",
            "title": "Identify POP3 with Metasploit",
            "environment": "MSFCONSOLE",
            "lines": [
              {
                "kind": "command",
                "prompt": "msf6 >",
                "text": "use auxiliary/scanner/pop3/pop3_version"
              },
              {
                "kind": "command",
                "prompt": "msf6 auxiliary(scanner/pop3/pop3_version) >",
                "text": "set RHOSTS 192.168.56.101"
              },
              {
                "kind": "command",
                "prompt": "msf6 auxiliary(scanner/pop3/pop3_version) >",
                "text": "show options"
              },
              {
                "kind": "command",
                "prompt": "msf6 auxiliary(scanner/pop3/pop3_version) >",
                "text": "show missing"
              },
              {
                "kind": "command",
                "prompt": "msf6 auxiliary(scanner/pop3/pop3_version) >",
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
      "takeaway": "Enumerate IMAP and POP3 separately and record their capabilities and certificate evidence."
    },
    {
      "id": "connections",
      "indexLabel": "04",
      "shortTitle": "Connections",
      "title": "Connection Methods",
      "intro": "Netcat is for plaintext banner/capability inspection; use OpenSSL or cURL with TLS for authenticated access.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "terminal",
          "terminal": {
            "id": "imap-plain",
            "title": "IMAP plaintext",
            "environment": "LINUX",
            "caption": "Read the greeting, then send a1 CAPABILITY and a2 LOGOUT without logging in.",
            "copyCommand": "nc 192.0.2.25 143",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "nc 192.0.2.25 143"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "imap-tls",
            "title": "IMAP implicit TLS",
            "environment": "LINUX",
            "caption": "Connect directly with TLS; send a1 CAPABILITY and inspect tagged completion replies.",
            "copyCommand": "openssl s_client -connect 192.0.2.25:993 -servername mail.lab.example -crlf -quiet",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "openssl s_client -connect 192.0.2.25:993 -servername mail.lab.example -crlf -quiet"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "imap-starttls",
            "title": "IMAP STARTTLS",
            "environment": "LINUX",
            "caption": "OpenSSL upgrades the session. Request CAPABILITY again inside TLS before authenticating.",
            "copyCommand": "openssl s_client -starttls imap -connect 192.0.2.25:143 -servername mail.lab.example -crlf -quiet",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "openssl s_client -starttls imap -connect 192.0.2.25:143 -servername mail.lab.example -crlf -quiet"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "pop3-plain",
            "title": "POP3 plaintext",
            "environment": "LINUX",
            "caption": "Read +OK, then send CAPA and QUIT. Do not send USER/PASS over plaintext.",
            "copyCommand": "nc 192.0.2.25 110",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "nc 192.0.2.25 110"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "pop3-tls",
            "title": "POP3 implicit TLS",
            "environment": "LINUX",
            "caption": "Connect directly with TLS and inspect +OK before authentication.",
            "copyCommand": "openssl s_client -connect 192.0.2.25:995 -servername mail.lab.example -crlf -quiet",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "openssl s_client -connect 192.0.2.25:995 -servername mail.lab.example -crlf -quiet"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "pop3-stls",
            "title": "POP3 STLS",
            "environment": "LINUX",
            "caption": "OpenSSL sends STLS before login. Request CAPA again after the TLS upgrade.",
            "copyCommand": "openssl s_client -starttls pop3 -connect 192.0.2.25:110 -servername mail.lab.example -crlf -quiet",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "openssl s_client -starttls pop3 -connect 192.0.2.25:110 -servername mail.lab.example -crlf -quiet"
              }
            ]
          }
        },
        {
          "type": "paragraph",
          "text": "OpenSSL: -crlf sends the line endings expected by mail protocols; -servername supplies TLS SNI. These diagnostic sessions do not enforce certificate verification: add -verify_return_error -verify_hostname mail.lab.example -CAfile ./lab-ca.pem to validate against your lab CA."
        },
        {
          "type": "paragraph",
          "text": "If Netcat does not send CRLF, use its implementation-specific CRLF option or printf with explicit \\r\\n line endings. OpenSSL examples already use -crlf."
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "imap-curl",
            "title": "IMAP mailbox list with cURL",
            "environment": "LINUX",
            "caption": "Prompts for the lab password; inspect the mailbox listing and verbose capability exchange.",
            "copyCommand": "curl -k -v --user labuser imaps://192.0.2.25/",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "curl -k -v --user labuser imaps://192.0.2.25/"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "imap-curl-starttls",
            "title": "Require IMAP STARTTLS with cURL",
            "environment": "LINUX",
            "caption": "--ssl-reqd requires a successful TLS upgrade; a missing STARTTLS capability should fail the connection.",
            "copyCommand": "curl -k -v --ssl-reqd --user labuser imap://192.0.2.25/",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "curl -k -v --ssl-reqd --user labuser imap://192.0.2.25/"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "pop3-curl",
            "title": "POP3 message list with cURL",
            "environment": "LINUX",
            "caption": "Prompts for the password and lists message numbers and sizes.",
            "copyCommand": "curl -k -v --user labuser pop3s://192.0.2.25/",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "curl -k -v --user labuser pop3s://192.0.2.25/"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "pop3-curl-retrieve",
            "title": "Retrieve POP3 message 1",
            "environment": "LINUX",
            "caption": "Prints message 1, if present; retrieval does not issue DELE.",
            "copyCommand": "curl -k --user labuser pop3s://192.0.2.25/1",
            "lines": [
              {
                "kind": "command",
                "prompt": "$",
                "text": "curl -k --user labuser pop3s://192.0.2.25/1"
              }
            ]
          }
        },
        {
          "type": "paragraph",
          "text": "The -k examples bypass certificate verification for controlled labs only. For verified TLS, remove -k, use a hostname matching the certificate, and add --cacert ./lab-ca.pem when using a private lab CA; verbose logs may contain sensitive session data."
        }
      ],
      "takeaway": "Match the client tool to the TLS mode; require certificate validation for authenticated access."
    },
    {
      "id": "commands",
      "indexLabel": "05",
      "shortTitle": "Commands",
      "title": "Essential Protocol Commands",
      "intro": "Use message numbers returned by the current session; message 1 is only an example and may not exist.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "comparison-table",
          "id": "imap-commands",
          "title": "IMAP command reference",
          "columns": [
            "Command",
            "Purpose / what to look for"
          ],
          "rows": [
            {
              "cells": [
                "a1 CAPABILITY",
                "List supported extensions and authentication mechanisms."
              ]
            },
            {
              "cells": [
                "a2 LOGIN labuser labpassword",
                "Authenticate over TLS; unavailable when LOGIN is disabled."
              ]
            },
            {
              "cells": [
                "a3 LIST \"\" *",
                "List all visible mailboxes."
              ]
            },
            {
              "cells": [
                "a4 SELECT INBOX",
                "Select INBOX, usually read-write if permitted."
              ]
            },
            {
              "cells": [
                "a5 EXAMINE INBOX",
                "Open INBOX read-only."
              ]
            },
            {
              "cells": [
                "a6 SEARCH ALL",
                "Return message sequence numbers in the selected mailbox."
              ]
            },
            {
              "cells": [
                "a7 FETCH 1 BODY[]",
                "Retrieve message 1; can set the \\Seen flag in a read-write mailbox."
              ]
            },
            {
              "cells": [
                "a8 FETCH 1 BODY.PEEK[]",
                "Retrieve message 1 without implicitly setting \\Seen."
              ]
            },
            {
              "cells": [
                "a9 STORE 1 +FLAGS (\\Seen)",
                "Mark message 1 as read; requires a writable mailbox."
              ]
            },
            {
              "cells": [
                "a10 LOGOUT",
                "End the session."
              ]
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "IMAP tags such as a1 and a2 match commands to completion responses. Wait for the matching tagged OK, NO, or BAD; untagged lines begin with * and can arrive before completion."
        },
        {
          "type": "comparison-table",
          "id": "pop3-commands",
          "title": "POP3 command reference",
          "columns": [
            "Command",
            "Purpose / what to look for"
          ],
          "rows": [
            {
              "cells": [
                "CAPA",
                "List supported capabilities, when implemented."
              ]
            },
            {
              "cells": [
                "USER labuser",
                "Select the username."
              ]
            },
            {
              "cells": [
                "PASS labpassword",
                "Authenticate; send only after TLS is established."
              ]
            },
            {
              "cells": [
                "STAT",
                "Return message count and total size in octets."
              ]
            },
            {
              "cells": [
                "LIST",
                "List message numbers and sizes."
              ]
            },
            {
              "cells": [
                "RETR 1",
                "Retrieve message 1, including headers."
              ]
            },
            {
              "cells": [
                "DELE 1",
                "Mark message 1 for deletion in this session."
              ]
            },
            {
              "cells": [
                "RSET",
                "Cancel all pending deletion marks."
              ]
            },
            {
              "cells": [
                "NOOP",
                "Check that the session is still active."
              ]
            },
            {
              "cells": [
                "STLS",
                "Upgrade to TLS before authentication, if advertised."
              ]
            },
            {
              "cells": [
                "QUIT",
                "End the session; after login, commit pending deletions."
              ]
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "POP3 replies begin with +OK or -ERR. DELE marks a message; deletion is normally committed when QUIT successfully enters the update phase after authentication. RETR alone does not delete mail; use RSET before QUIT to cancel pending deletions."
        }
      ],
      "takeaway": "IMAP uses tagged commands; POP3 replies with +OK or -ERR and handles deletion separately."
    },
    {
      "id": "workflow",
      "indexLabel": "06",
      "shortTitle": "Workflow",
      "title": "Practical Workflow",
      "intro": "Establish an encrypted connection and use valid credentials for an authorized mailbox.",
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
            "id": "imap-session",
            "title": "IMAP: read-only mailbox enumeration",
            "environment": "IMAP",
            "caption": "Send one command at a time and wait for its tagged completion. EXAMINE is the read-only alternative to SELECT; fetch 1 only if SEARCH returns it. Credentials here are fictional.",
            "copyCommand": "a1 LOGIN labuser labpassword\na2 LIST \"\" *\na3 EXAMINE INBOX\na4 SEARCH ALL\na5 FETCH 1 BODY.PEEK[]\na6 LOGOUT",
            "lines": [
              {
                "kind": "command",
                "prompt": ">",
                "text": "a1 LOGIN labuser labpassword"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "a2 LIST \"\" *"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "a3 EXAMINE INBOX"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "a4 SEARCH ALL"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "a5 FETCH 1 BODY.PEEK[]"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "a6 LOGOUT"
              }
            ]
          }
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "pop3-session",
            "title": "POP3: retrieve a lab message",
            "environment": "POP3",
            "caption": "Use an already encrypted connection. Wait for each reply and retrieve 1 only if LIST contains it; this workflow deliberately includes no DELE.",
            "copyCommand": "CAPA\nUSER labuser\nPASS labpassword\nSTAT\nLIST\nRETR 1\nQUIT",
            "lines": [
              {
                "kind": "command",
                "prompt": ">",
                "text": "CAPA"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "USER labuser"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "PASS labpassword"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "STAT"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "LIST"
              },
              {
                "kind": "command",
                "prompt": ">",
                "text": "RETR 1"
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
          "text": "Record service/version hints, certificate names, TLS behavior, authentication capabilities, mailbox names, and relevant message headers. Note the distinction between successful authentication and actual mailbox access."
        }
      ],
      "takeaway": "Inspect capabilities, authenticate inside TLS, and list a mailbox before fetching a message."
    },
    {
      "id": "risks",
      "indexLabel": "07",
      "shortTitle": "Risks",
      "title": "Dangerous Settings & Security Risks",
      "intro": "Check credential transport, account policy, logging, and version-specific configuration.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "comparison-table",
          "id": "dovecot-settings",
          "title": "Dovecot authentication settings (2.3 names)",
          "columns": [
            "Setting",
            "Behavior / risk"
          ],
          "rows": [
            {
              "cells": [
                "auth_debug",
                "Detailed authentication diagnostics; normally hides passwords, but can expose account and backend details."
              ]
            },
            {
              "cells": [
                "auth_debug_passwords",
                "Removes password hiding in authentication debug logs; can expose plaintext credentials."
              ]
            },
            {
              "cells": [
                "auth_verbose",
                "Logs failed authentication attempts; useful for auditing, with appropriate log access controls."
              ]
            },
            {
              "cells": [
                "auth_verbose_passwords",
                "Can log failed passwords in plain or hashed form depending on the value; hashes remain sensitive."
              ]
            },
            {
              "cells": [
                "auth_anonymous_username",
                "Maps the anonymous identity to an account; does not independently enable anonymous authentication."
              ]
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "These are Dovecot 2.3-era setting names; check the documentation for the installed version before applying configuration. Anonymous access also requires an enabled anonymous authentication mechanism and supporting account configuration."
        },
        {
          "type": "risk-list",
          "title": "Mail access risk checklist",
          "items": [
            "Plaintext USER/PASS or IMAP LOGIN exposes credentials; enforce TLS before password authentication.",
            "Weak or default credentials permit mailbox access even when transport encryption is correct.",
            "Missing TLS or failed STARTTLS/STLS upgrades should stop authentication, not trigger a plaintext fallback.",
            "Verbose banners can disclose software or internal hostnames; validate version hints before reporting a vulnerability.",
            "Authentication and protocol debug logs may expose passwords, account names, and message data; restrict access and disable unnecessary sensitive logging."
          ]
        }
      ],
      "takeaway": "Protect credentials in transit and in logs, and check Dovecot settings against its installed version."
    }
  ],
  "authorAttributionNote": "Examples use fictional lab hosts and controlled accounts for authorized testing.",
  "references": [
    {
      "label": "IMAP: RFC 9051",
      "href": "https://www.rfc-editor.org/rfc/rfc9051"
    },
    {
      "label": "POP3: RFC 1939",
      "href": "https://www.rfc-editor.org/rfc/rfc1939"
    },
    {
      "label": "Dovecot 2.3 authentication settings",
      "href": "https://doc.dovecot.org/2.3/settings/core/"
    },
    {
      "label": "cURL options",
      "href": "https://curl.se/docs/manpage.html"
    },
    {
      "label": "Nmap IMAP capabilities",
      "href": "https://nmap.org/nsedoc/scripts/imap-capabilities.html"
    },
    {
      "label": "Nmap POP3 capabilities",
      "href": "https://nmap.org/nsedoc/scripts/pop3-capabilities.html"
    }
  ]
};
