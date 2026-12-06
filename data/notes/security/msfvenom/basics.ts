import type { SecurityNoteEntry } from "@/types/security-notes";

export const msfvenomBasicsNote: SecurityNoteEntry = {
  "slug": "basics",
  "folderSlug": "msfvenom",
  "folderTitle": "MSFVenom",
  "title": "MSFVenom: Payloads, Formats & Encoding",
  "summary": "Payload generation, output formats, byte constraints, encoding and how to interpret analysis results.",
  "publishedAt": "2026-12-02",
  "updatedAt": "2026-12-06",
  "difficulty": "Study Reference",
  "readingTime": 8,
  "tags": [
    "Security",
    "MSFVenom",
    "Metasploit",
    "Encoding"
  ],
  "protocolBadge": "Payload formats",
  "ports": "Not applicable",
  "daemon": "Metasploit Framework",
  "quickFacts": [],
  "diagrams": [
    {
      "id": "null-byte",
      "partId": "bad-characters",
      "figLabel": "Concept",
      "title": "Null-terminated input",
      "summary": "",
      "keyPoints": [],
      "imageSrc": "/media/notes/security/msfvenom/basics/null-byte.png",
      "swapPath": "public/media/notes/security/msfvenom/basics/null-byte.png",
      "alt": "The string A B C stops at the null byte. D E F remain outside the processed string."
    },
    {
      "id": "nop-sled",
      "partId": "nop-sleds",
      "figLabel": "Concept",
      "title": "Conceptual NOP instruction layout",
      "summary": "",
      "keyPoints": [],
      "imageSrc": "/media/notes/security/msfvenom/basics/nop-sled.png",
      "swapPath": "public/media/notes/security/msfvenom/basics/nop-sled.png",
      "alt": "Without padding, execution starts at the useful instructions. With a NOP sled, several entry positions lead toward the useful instructions."
    }
  ],
  "inspectors": {},
  "parts": [
    {
      "id": "fundamentals",
      "shortTitle": "Fundamentals",
      "title": "01. Fundamentals",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "subheading",
          "text": "What is MSFVenom?"
        },
        {
          "type": "paragraph",
          "text": "MSFVenom is a command-line tool within the Metasploit Framework used to generate, encode, and format payloads for different platforms and architectures."
        },
        {
          "type": "paragraph",
          "text": "It combines payload generation and encoding into a single tool."
        },
        {
          "type": "subheading",
          "text": "MSFVenom vs. Metasploit"
        },
        {
          "type": "comparison-table",
          "id": "fundamentals-table-4",
          "columns": [
            "Tool",
            "Purpose"
          ],
          "rows": [
            {
              "cells": [
                "Metasploit",
                "A complete penetration-testing framework."
              ]
            },
            {
              "cells": [
                "MSFVenom",
                "A standalone payload generation and formatting tool within the framework."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "options",
      "shortTitle": "Working with MSFVenom",
      "title": "02. Working with MSFVenom",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "subheading",
          "text": "Essential Commands"
        },
        {
          "type": "comparison-table",
          "id": "options-table-1",
          "columns": [
            "Command",
            "Description"
          ],
          "rows": [
            {
              "cells": [
                "msfvenom --help",
                "Display available options."
              ]
            },
            {
              "cells": [
                "msfvenom --list payloads",
                "List available payloads."
              ]
            },
            {
              "cells": [
                "msfvenom --list formats",
                "List supported output formats."
              ]
            },
            {
              "cells": [
                "msfvenom --list archs",
                "List supported architectures."
              ]
            },
            {
              "cells": [
                "msfvenom --list encoders",
                "List available encoders."
              ]
            }
          ]
        },
        {
          "type": "subheading",
          "text": "Common Options"
        },
        {
          "type": "comparison-table",
          "id": "options-table-3",
          "columns": [
            "Option",
            "Purpose"
          ],
          "rows": [
            {
              "cells": [
                "-p",
                "Select the payload."
              ]
            },
            {
              "cells": [
                "-a",
                "Specify the architecture."
              ]
            },
            {
              "cells": [
                "--platform",
                "Specify the platform."
              ]
            },
            {
              "cells": [
                "-f",
                "Specify the output format."
              ]
            },
            {
              "cells": [
                "-o",
                "Specify the output file."
              ]
            },
            {
              "cells": [
                "-e",
                "Select an encoder."
              ]
            },
            {
              "cells": [
                "-b",
                "Specify bad characters."
              ]
            },
            {
              "cells": [
                "-i",
                "Specify encoder iterations."
              ]
            },
            {
              "cells": [
                "-n",
                "Specify NOP sled length."
              ]
            },
            {
              "cells": [
                "--pad-nops",
                "Interpret the NOP length as the total payload size."
              ]
            },
            {
              "cells": [
                "-s",
                "Specify maximum payload space."
              ]
            },
            {
              "cells": [
                "--encoder-space",
                "Specify maximum encoded payload space."
              ]
            },
            {
              "cells": [
                "-v",
                "Specify a variable name in supported source formats."
              ]
            },
            {
              "cells": [
                "-c",
                "Include additional Win32 shellcode."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "formats",
      "shortTitle": "Payload Generation & Output Formats",
      "title": "03. Payload Generation & Output Formats",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Payload generation involves three separate concepts:"
        },
        {
          "type": "bullets",
          "items": [
            "Payload: What functionality the code provides.",
            "Architecture and Platform: Where the code is intended to run.",
            "Output Format: How the generated code is packaged or represented."
          ]
        },
        {
          "type": "subheading",
          "text": "Output Formats"
        },
        {
          "type": "comparison-table",
          "id": "formats-table-3",
          "columns": [
            "Format",
            "Description"
          ],
          "rows": [
            {
              "cells": [
                "exe",
                "Windows executable container."
              ]
            },
            {
              "cells": [
                "elf",
                "Linux executable container."
              ]
            },
            {
              "cells": [
                "macho",
                "macOS Mach-O container."
              ]
            },
            {
              "cells": [
                "raw",
                "Raw payload bytes."
              ]
            },
            {
              "cells": [
                "python",
                "Payload bytes represented as Python source code."
              ]
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "Payload size is not necessarily the same as output file size."
        },
        {
          "type": "paragraph",
          "text": "A source-code representation containing payload bytes is not necessarily a complete executable program."
        },
        {
          "type": "subheading",
          "text": "Basic Generation Example"
        },
        {
          "type": "paragraph",
          "text": "A non-network message-box example for an isolated Windows VM:"
        },
        {
          "type": "terminal",
          "terminal": {
            "id": "formats-commands-8",
            "title": "MSFVenom options",
            "environment": "LINUX",
            "lines": [
              {
                "kind": "command",
                "text": "msfvenom -p windows/messagebox --list-options"
              },
              {
                "kind": "command",
                "text": "msfvenom -p windows/messagebox TEXT=Study TITLE=Demo -f exe -o study-message.exe"
              }
            ]
          }
        },
        {
          "type": "paragraph",
          "text": "Compare the generated payload size with the final executable file size."
        }
      ]
    },
    {
      "id": "bad-characters",
      "shortTitle": "Bad Characters",
      "title": "04. Bad Characters",
      "intro": "",
      "diagramIds": [
        "null-byte"
      ],
      "blocks": [
        {
          "type": "subheading",
          "text": "What are Bad Characters?"
        },
        {
          "type": "paragraph",
          "text": "Bad characters are bytes that may terminate, truncate, or modify input before it reaches its intended destination."
        },
        {
          "type": "comparison-table",
          "id": "bad-characters-table-2",
          "columns": [
            "Character",
            "Meaning",
            "Potential Issue"
          ],
          "rows": [
            {
              "cells": [
                "\\x00",
                "Null Byte",
                "May terminate a C string."
              ]
            },
            {
              "cells": [
                "\\x0A",
                "Line Feed",
                "May terminate a line or protocol record."
              ]
            },
            {
              "cells": [
                "\\x0D",
                "Carriage Return",
                "May affect text-based input."
              ]
            },
            {
              "cells": [
                "\\xFF",
                "Byte value 255",
                "Depends on the application."
              ]
            }
          ]
        },
        {
          "type": "subheading",
          "text": "Why Do Bad Characters Matter?"
        },
        {
          "type": "paragraph",
          "text": "Consider an application that processes input as a null-terminated string."
        },
        {
          "type": "code-sample",
          "lines": [
            "Original bytes:  A B C \\x00 D E F",
            "Processed input: A B C"
          ]
        },
        {
          "type": "diagram-embed",
          "diagramIds": [
            "null-byte"
          ],
          "hideSummary": true,
          "disableZoom": true
        },
        {
          "type": "paragraph",
          "text": "The application stops reading when it encounters the null byte. The remaining data is not processed as part of that string."
        },
        {
          "type": "paragraph",
          "text": "The problem is not that the byte is inherently invalid. The problem is how the receiving application interprets it."
        },
        {
          "type": "paragraph",
          "text": "Bad characters depend on the application, protocol, and input-processing mechanism."
        },
        {
          "type": "paragraph",
          "text": "Bad characters are input constraints, not an antivirus blacklist."
        },
        {
          "type": "paragraph",
          "text": "**Bad characters are determined by how the receiving application processes the payload, not by the payload itself.**"
        },
        {
          "type": "subheading",
          "text": "Where do these bytes go?"
        },
        {
          "type": "paragraph",
          "text": "Suppose a C program receives the following example payload as data:"
        },
        {
          "type": "code-sample",
          "lines": [
            "char payload[] = \"ABC\\x00\" \"DEF\";"
          ]
        },
        {
          "type": "paragraph",
          "text": "Adjacent string literals form one array. This example contains seven data bytes: A, B, C, a null byte, D, E and F. C adds a terminating null byte at the end, so the array occupies eight bytes."
        },
        {
          "type": "code-sample",
          "lines": [
            "strlen(payload);  // 3",
            "sizeof(payload) - 1;  // 7 data bytes"
          ]
        },
        {
          "type": "paragraph",
          "text": "strlen stops at the first null byte and reports three bytes. A binary-data routine supplied with the seven-byte length can process all seven data bytes, including the embedded null."
        },
        {
          "type": "paragraph",
          "text": "The receiving program determines whether it treats the bytes as a null-terminated string or as binary data with an explicit length."
        }
      ]
    },
    {
      "id": "encoding",
      "shortTitle": "Encoding",
      "title": "05. Encoding",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "subheading",
          "text": "What is Encoding?"
        },
        {
          "type": "paragraph",
          "text": "Encoding transforms payload bytes into another representation while preserving their intended functionality through a compatible decoding mechanism."
        },
        {
          "type": "subheading",
          "text": "Why Do We Use Encoding?"
        },
        {
          "type": "paragraph",
          "text": "The primary benefit of encoding is representing data in a form that is compatible with a particular processing environment."
        },
        {
          "type": "paragraph",
          "text": "For example, a text-based communication system may not support arbitrary binary data. Encoding allows that data to be represented using supported characters."
        },
        {
          "type": "paragraph",
          "text": "A simple Base64 example:"
        },
        {
          "type": "code-sample",
          "lines": [
            "Original data:  Hello",
            "Encoded data:   SGVsbG8=",
            "Decoded data:   Hello"
          ]
        },
        {
          "type": "paragraph",
          "text": "The representation changes, but the original information remains recoverable."
        },
        {
          "type": "paragraph",
          "text": "In MSFVenom, encoders can address byte-level restrictions while retaining the intended payload functionality."
        },
        {
          "type": "subheading",
          "text": "Encoding vs. Encryption"
        },
        {
          "type": "comparison-table",
          "id": "encoding-table-10",
          "columns": [
            "Feature",
            "Encoding",
            "Encryption"
          ],
          "rows": [
            {
              "cells": [
                "Main purpose",
                "Data representation and compatibility.",
                "Data confidentiality."
              ]
            },
            {
              "cells": [
                "Secret key required",
                "Generally no.",
                "Yes."
              ]
            },
            {
              "cells": [
                "Reversing the process",
                "Decoding.",
                "Decryption."
              ]
            },
            {
              "cells": [
                "Common examples",
                "Base64, hexadecimal.",
                "AES, ChaCha20."
              ]
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "Encoding is not intended to protect information from unauthorized access."
        },
        {
          "type": "paragraph",
          "text": "Encryption protects the confidentiality of data, but does not inherently make executable behavior invisible to security tools."
        },
        {
          "type": "subheading",
          "text": "Shikata Ga Nai"
        },
        {
          "type": "paragraph",
          "text": "Shikata Ga Nai is a well-known historical x86 polymorphic encoder available in Metasploit."
        },
        {
          "type": "paragraph",
          "text": "Polymorphic encoding can produce different byte representations while preserving the underlying functionality."
        },
        {
          "type": "subheading",
          "text": "Encoder Iterations"
        },
        {
          "type": "paragraph",
          "text": "Iterations represent the number of times an encoding process is applied."
        },
        {
          "type": "paragraph",
          "text": "Additional iterations may increase payload size, decoder overhead, and execution complexity."
        },
        {
          "type": "paragraph",
          "text": "More iterations do not necessarily provide a meaningful advantage."
        },
        {
          "type": "paragraph",
          "text": "Encoding is not a guarantee of antivirus bypass."
        }
      ]
    },
    {
      "id": "nop-sleds",
      "shortTitle": "NOP Sleds & Payload Size",
      "title": "06. NOP Sleds & Payload Size",
      "intro": "",
      "diagramIds": [
        "nop-sled"
      ],
      "blocks": [
        {
          "type": "subheading",
          "text": "What is a NOP?"
        },
        {
          "type": "paragraph",
          "text": "NOP stands for No Operation. It is a processor instruction that performs no meaningful operation before execution continues to the next instruction."
        },
        {
          "type": "paragraph",
          "text": "Receiving and reading a payload as data is different from executing it as machine instructions."
        },
        {
          "type": "subheading",
          "text": "What is a NOP Sled?"
        },
        {
          "type": "paragraph",
          "text": "A NOP sled is a sequence of NOP instructions historically used in certain memory exploitation techniques to provide a larger execution landing area."
        },
        {
          "type": "subheading",
          "text": "Why Do We Use NOP Sleds?"
        },
        {
          "type": "diagram-embed",
          "diagramIds": [
            "nop-sled"
          ],
          "hideSummary": true,
          "disableZoom": true
        },
        {
          "type": "paragraph",
          "text": "In certain buffer overflow scenarios, the execution starting address may not precisely match the beginning of the payload. A NOP sled provides a larger execution landing area, reducing sensitivity to this uncertainty."
        },
        {
          "type": "paragraph",
          "text": "**The NOP sled does not trigger execution; it makes the execution starting point more tolerant of small address errors.**"
        },
        {
          "type": "paragraph",
          "text": "The purpose is to improve tolerance to uncertainty in instruction location, not to add functionality to the payload."
        },
        {
          "type": "paragraph",
          "text": "NOP sleds are context-dependent and are not required for every payload or executable."
        },
        {
          "type": "subheading",
          "text": "Size Considerations"
        },
        {
          "type": "paragraph",
          "text": "There are three different size measurements:"
        },
        {
          "type": "comparison-table",
          "id": "nop-sleds-table-12",
          "columns": [
            "Measurement",
            "Description"
          ],
          "rows": [
            {
              "cells": [
                "Payload Size",
                "Size of the payload bytes."
              ]
            },
            {
              "cells": [
                "Encoded Payload Size",
                "Size after encoding and associated decoding overhead."
              ]
            },
            {
              "cells": [
                "Output File Size",
                "Total size of the generated file, including its container."
              ]
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "There is no universally recommended NOP count or padding size. Excessive padding consumes memory and may exceed the available space."
        },
        {
          "type": "paragraph",
          "text": "File size alone does not establish whether an artifact will be detected."
        }
      ]
    },
    {
      "id": "variable-names",
      "shortTitle": "Variable Names",
      "title": "07. Variable Names",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "**Note:** Changing the payload variable name is mainly useful when integrating generated output into existing source code. It avoids naming conflicts and improves readability. It does not change the payload bytes or their functionality."
        },
        {
          "type": "paragraph",
          "text": "The --var-name option changes the variable identifier used in supported source-code output formats."
        },
        {
          "type": "paragraph",
          "text": "For example:"
        },
        {
          "type": "code-sample",
          "lines": [
            "buf = b\"Hello\""
          ]
        },
        {
          "type": "code-sample",
          "lines": [
            "data = b\"Hello\""
          ]
        },
        {
          "type": "paragraph",
          "text": "Both variables contain exactly the same bytes."
        },
        {
          "type": "subheading",
          "text": "Why Do We Change Variable Names?"
        },
        {
          "type": "paragraph",
          "text": "Custom variable names are useful when integrating generated source code into an existing program."
        },
        {
          "type": "paragraph",
          "text": "They can improve readability, follow naming conventions, and avoid conflicts with existing variables."
        },
        {
          "type": "subheading",
          "text": "What Actually Changes?"
        },
        {
          "type": "comparison-table",
          "id": "variable-names-table-9",
          "columns": [
            "Property",
            "Affected?"
          ],
          "rows": [
            {
              "cells": [
                "Variable identifier",
                "Yes"
              ]
            },
            {
              "cells": [
                "Source-code text",
                "Yes"
              ]
            },
            {
              "cells": [
                "Source-file hash",
                "Generally yes"
              ]
            },
            {
              "cells": [
                "Stored payload bytes",
                "No"
              ]
            },
            {
              "cells": [
                "Intended functionality",
                "No, assuming references are updated correctly."
              ]
            },
            {
              "cells": [
                "Execution privileges",
                "No"
              ]
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "A source file's hash can change even when its underlying functionality remains identical."
        },
        {
          "type": "paragraph",
          "text": "Changing a variable name changes the source representation, not the payload itself."
        }
      ]
    },
    {
      "id": "transfer-execution",
      "shortTitle": "File Transfer & Execution Concepts",
      "title": "08. File Transfer & Execution Concepts",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "subheading",
          "text": "Serving vs. Downloading vs. Executing"
        },
        {
          "type": "comparison-table",
          "id": "transfer-execution-table-1",
          "columns": [
            "Operation",
            "Description"
          ],
          "rows": [
            {
              "cells": [
                "Serving",
                "Making a file available through a server."
              ]
            },
            {
              "cells": [
                "Downloading",
                "Transferring the file to a client."
              ]
            },
            {
              "cells": [
                "Executing",
                "Running the file on the operating system."
              ]
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "These are three separate operations. Downloading a file does not automatically execute it."
        },
        {
          "type": "subheading",
          "text": "Human Interface Devices (HID)"
        },
        {
          "type": "paragraph",
          "text": "A Human Interface Device is a device that provides input to a computer, such as a keyboard or mouse."
        },
        {
          "type": "paragraph",
          "text": "A microcontroller can emulate a keyboard, but the resulting application and script activity remain subject to operating-system security controls and endpoint monitoring."
        }
      ]
    },
    {
      "id": "analysis",
      "shortTitle": "Static & Dynamic Analysis",
      "title": "09. Static & Dynamic Analysis",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "subheading",
          "text": "Static Analysis vs. Dynamic Analysis"
        },
        {
          "type": "comparison-table",
          "id": "analysis-table-1",
          "columns": [
            "Feature",
            "Static Analysis",
            "Dynamic Analysis"
          ],
          "rows": [
            {
              "cells": [
                "Execution required",
                "No",
                "Yes"
              ]
            },
            {
              "cells": [
                "Objective",
                "Understand possible behavior.",
                "Observe actual behavior."
              ]
            },
            {
              "cells": [
                "Evidence",
                "Strings, hashes, headers, imports and disassembly.",
                "Processes, memory, files, registry and network activity."
              ]
            }
          ]
        },
        {
          "type": "subheading",
          "text": "Understanding Detection Results"
        },
        {
          "type": "comparison-table",
          "id": "analysis-table-3",
          "columns": [
            "Result",
            "Meaning"
          ],
          "rows": [
            {
              "cells": [
                "Detected",
                "The security engine flagged the artifact."
              ]
            },
            {
              "cells": [
                "Not Detected",
                "No detection was reported during that test."
              ]
            },
            {
              "cells": [
                "Not Scanned",
                "The artifact was not examined."
              ]
            },
            {
              "cells": [
                "Scan Failed",
                "The scan did not complete successfully."
              ]
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "A static non-detection does not guarantee that the artifact will remain undetected during execution."
        },
        {
          "type": "subheading",
          "text": "VirusTotal & Privacy"
        },
        {
          "type": "paragraph",
          "text": "Standard VirusTotal submissions may be shared with security vendors and customers. Private or confidential study artifacts should remain local unless that sharing is intended."
        }
      ]
    },
    {
      "id": "related-articles",
      "shortTitle": "Related Articles",
      "title": "10. Related Articles",
      "intro": "",
      "diagramIds": [],
      "blocks": [
        {
          "type": "context-links",
          "links": [
            {
              "label": "Metasploit Framework",
              "href": "/notes/security/metasploit/framework/"
            },
            {
              "label": "Callback Execution",
              "href": "/notes/security/meterpreter/callback-execution/"
            },
            {
              "label": "Loader Analysis",
              "href": "/notes/security/meterpreter/loader-analysis/"
            }
          ]
        }
      ]
    }
  ],
  "references": [
    {
      "label": "MSFVenom source and option definitions",
      "href": "https://github.com/rapid7/metasploit-framework/blob/master/msfvenom"
    },
    {
      "label": "VirusTotal private scanning",
      "href": "https://docs.virustotal.com/docs/private-scanning"
    }
  ]
};
