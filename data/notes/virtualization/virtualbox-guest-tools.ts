import type { SecurityNoteEntry } from "@/types/security-notes";

export const virtualboxGuestToolsNote: SecurityNoteEntry = {
  slug: "virtualbox-guest-tools",
  folderSlug: "virtualization",
  folderTitle: "Virtualization",
  title: "VirtualBox Guest Tools on Linux",
  summary:
    "A compact guide to reinstalling VirtualBox guest integration on Debian-based Linux guests and verifying display, pointer, and clipboard behavior.",
  publishedAt: "2026-12-01",
  updatedAt: "2026-12-01",
  difficulty: "Beginner",
  readingTime: 5,
  tags: ["virtualbox", "virtualization", "linux", "guest-additions", "lab-setup"],
  protocolBadge: "LAB SETUP",
  ports: "N/A",
  daemon: "VirtualBox guest services",
  quickFacts: [
    { label: "Run commands in", value: "Linux guest" },
    { label: "Package", value: "virtualbox-guest-x11" },
    { label: "Finish with", value: "Reboot" }
  ],
  diagrams: [
    {
      id: "virtualbox-guest-integration",
      figLabel: "Integration path",
      partId: "guest-tools",
      title: "How VirtualBox guest integration fits together",
      summary:
        "The host runs VirtualBox, the Linux guest loads guest services, and the VM settings decide which integration features are available.",
      keyPoints: [],
      imageSrc: "/media/notes/virtualization/virtualbox-guest-tools/guest-tools-integration.webp",
      panoramic: true,
      swapPath: "public/media/notes/virtualization/virtualbox-guest-tools/guest-tools-integration.webp",
      alt: "VirtualBox integration path from the host operating system through VirtualBox and the Linux guest to display resize, pointer, and clipboard features."
    }
  ],
  parts: [
    {
      id: "guest-tools",
      shortTitle: "Guest Tools",
      title: "What Guest Tools Provide",
      takeaway:
        "Guest services connect the Linux desktop to VirtualBox features while the VM settings still control whether each feature is enabled.",
      intro:
        "VirtualBox guest packages improve interaction between the host and a Linux virtual machine.",
      diagramIds: ["virtualbox-guest-integration"],
      blocks: [
        {
          type: "callout",
          tone: "info",
          title: "Guest context",
          body: [
            "Run package and reboot commands inside the Linux guest, not on the host operating system."
          ],
          inspectorIds: ["guest-context"]
        },
        {
          type: "diagram-embed",
          diagramIds: ["virtualbox-guest-integration"],
          layout: "single"
        },
        {
          type: "steps-grid",
          cards: [
            {
              code: "01",
              title: "Display resize",
              body: "The guest desktop can follow the VM window size when the display service is active.",
              inspectorId: "automatic-resize"
            },
            {
              code: "02",
              title: "Pointer integration",
              body: "The host and guest can share pointer movement without manual mouse capture.",
              inspectorId: "pointer-integration"
            },
            {
              code: "03",
              title: "Shared clipboard",
              body: "Clipboard exchange works only when VirtualBox settings permit it.",
              inspectorId: "shared-clipboard"
            }
          ]
        }
      ]
    },
    {
      id: "reinstall",
      shortTitle: "Reinstall",
      title: "Reinstall on a Debian-Based Guest",
      takeaway:
        "Refresh package metadata, reinstall the X11 guest package, then reboot the guest.",
      intro:
        "Use the distribution package when the guest is Debian-based and its repositories are available.",
      diagramIds: [],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "term-virtualbox-guest-tools-reinstall",
            title: "Reinstall guest integration",
            environment: "LINUX",
            caption: "Run all three commands inside the Linux guest.",
            copyCommand:
              "sudo apt update\nsudo apt install --reinstall virtualbox-guest-x11 -y\nsudo reboot",
            lines: [
              { kind: "command", prompt: "$", text: "sudo apt update", copyable: true },
              {
                kind: "command",
                prompt: "$",
                text: "sudo apt install --reinstall virtualbox-guest-x11 -y",
                copyable: true
              },
              { kind: "command", prompt: "$", text: "sudo reboot", copyable: true }
            ]
          }
        },
        {
          type: "context-links",
          links: [
            {
              label: "Check package availability",
              actionKind: "inspect",
              inspectorId: "package-availability"
            }
          ]
        }
      ]
    },
    {
      id: "verify",
      shortTitle: "Verify",
      title: "Reboot and Verify",
      takeaway:
        "Verify integration after reboot by resizing the window and testing only the features enabled in the VM settings.",
      intro:
        "A successful package command is not the final check; the guest must load the services after reboot.",
      diagramIds: [],
      blocks: [
        {
          type: "steps-grid",
          cards: [
            {
              code: "01",
              title: "Resize",
              body: "Resize the VirtualBox window and confirm that the Linux desktop follows it."
            },
            {
              code: "02",
              title: "Pointer",
              body: "Move the pointer between host and guest without repeated capture and release."
            },
            {
              code: "03",
              title: "Clipboard",
              body: "Enable the intended clipboard mode in VirtualBox, then test a harmless text value."
            }
          ]
        },
        {
          type: "callout",
          tone: "warn",
          title: "Settings still matter",
          body: [
            "Installing the package does not override a disabled Shared Clipboard or Drag and Drop setting."
          ],
          inspectorIds: ["reboot-verification"]
        }
      ]
    },
    {
      id: "troubleshooting",
      shortTitle: "Troubleshoot",
      title: "Troubleshooting Checklist",
      takeaway:
        "Confirm the guest distribution, repositories, package state, reboot, and VM feature settings before changing anything else.",
      intro: "Use a short evidence-first checklist when integration still does not work.",
      diagramIds: [],
      blocks: [
        {
          type: "bullets",
          items: [
            "Confirm that the commands ran inside a Debian-based Linux guest.",
            "Confirm that apt repositories are reachable and the package exists for the guest release.",
            "Reboot after the reinstall so the guest services can load.",
            "Check VirtualBox Shared Clipboard and Drag and Drop settings separately.",
            "Verify display resize, pointer integration, and clipboard behavior one feature at a time."
          ]
        }
      ]
    }
  ],
  inspectors: {
    "guest-context": {
      id: "guest-context",
      label: "Host vs guest context",
      category: "Concept",
      shortDefinition: "The host runs VirtualBox; the guest is the Linux system inside the VM.",
      details: ["Run apt and reboot commands in the guest terminal."],
      anchorSectionId: "guest-tools"
    },
    "automatic-resize": {
      id: "automatic-resize",
      label: "Automatic resize",
      category: "Concept",
      shortDefinition: "The guest display follows changes to the VirtualBox window size.",
      details: ["Test it after reboot by changing the VM window dimensions."],
      anchorSectionId: "guest-tools"
    },
    "pointer-integration": {
      id: "pointer-integration",
      label: "Pointer integration",
      category: "Concept",
      shortDefinition: "The host and guest coordinate pointer movement without repeated capture.",
      details: ["A working desktop service should let the pointer cross the VM boundary cleanly."],
      anchorSectionId: "guest-tools"
    },
    "shared-clipboard": {
      id: "shared-clipboard",
      label: "Shared clipboard",
      category: "Concept",
      shortDefinition: "VirtualBox can exchange clipboard text between host and guest.",
      details: ["The VM setting must enable the intended one-way or bidirectional mode."],
      securityNote: "Copy only non-sensitive test text while verifying the feature.",
      anchorSectionId: "guest-tools"
    },
    "package-availability": {
      id: "package-availability",
      label: "Package availability",
      category: "Command",
      shortDefinition: "apt can reinstall the package only when the configured repositories provide it.",
      details: ["Run apt update first and read any repository or package error before retrying."],
      anchorSectionId: "reinstall"
    },
    "reboot-verification": {
      id: "reboot-verification",
      label: "Reboot verification",
      category: "Concept",
      shortDefinition: "The reboot loads the installed guest services into the new desktop session.",
      details: ["Verify resize, pointer, and clipboard separately after the guest returns."],
      anchorSectionId: "verify"
    }
  },
  references: [
    {
      label: "VirtualBox User Manual: Guest Additions",
      href: "https://www.virtualbox.org/manual/ch04.html",
      detail: "Guest integration concepts and configuration."
    }
  ],
  authorAttributionNote:
    "The commands describe a Debian-based Linux guest running in an isolated VirtualBox lab."
};
