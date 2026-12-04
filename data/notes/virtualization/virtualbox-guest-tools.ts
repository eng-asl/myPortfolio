import type { SecurityNoteEntry } from "@/types/security-notes";

export const virtualboxGuestToolsNote: SecurityNoteEntry = {
  slug: "virtualbox-guest-tools",
  folderSlug: "virtualization",
  folderTitle: "Virtualization",
  title: "Linux Guest Tools for VirtualBox and VMware",
  summary: "Guest tools help a virtual machine work with its host. One visible change is that the guest desktop can resize when you resize the VM window.",
  publishedAt: "2026-12-01",
  updatedAt: "2026-12-04",
  difficulty: "Beginner",
  readingTime: 2,
  tags: ["virtualbox", "vmware", "virtualization", "linux", "guest-additions", "open-vm-tools", "debian", "lab-setup"],
  protocolBadge: "LAB SETUP",
  ports: "N/A",
  daemon: "VBoxService or vmtoolsd",
  quickFacts: [],
  diagrams: [],
  inspectors: {},
  references: [],
  parts: [
    {
      id: "guest-tools",
      shortTitle: "Guest tools",
      title: "What are guest tools?",
      intro: "The host is the computer running the VM. The guest is the operating system inside it.",
      diagramIds: [],
      blocks: [
        {
          type: "paragraph",
          text: "Guest tools are drivers and services installed inside the guest so it can use features the host provides, such as display resizing and clipboard sharing."
        },
        {
          type: "bullets",
          items: [
            "If you run your VM in VirtualBox, use Guest Additions.",
            "If you run your Linux VM in VMware, use your distribution’s `open-vm-tools` package."
          ]
        },
        {
          type: "paragraph",
          text: "Follow the Debian instructions below for VirtualBox or VMware."
        }
      ]
    },
    {
      id: "virtualbox",
      shortTitle: "VirtualBox",
      title: "VirtualBox Guest Additions on Debian",
      intro: "In a terminal inside the Debian VM, install the compiler and headers for its running kernel. The Guest Additions installer uses them to build its drivers.",
      diagramIds: [],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "debian-build-tools",
            title: "Install build dependencies",
            environment: "LINUX",
            lines: [
              { kind: "command", text: "sudo apt update" },
              { kind: "command", text: "sudo apt install build-essential dkms linux-headers-$(uname -r)" }
            ]
          }
        },
        {
          type: "paragraph",
          text: "In the VirtualBox window, choose Devices → Insert Guest Additions CD Image. In Debian’s file manager, open the mounted CD and open a terminal in that folder. Run the installer there."
        },
        {
          type: "terminal",
          terminal: {
            id: "virtualbox-additions",
            title: "Install VirtualBox Guest Additions",
            environment: "LINUX",
            lines: [
              { kind: "command", text: "sudo sh ./VBoxLinuxAdditions.run" }
            ]
          }
        },
        {
          type: "paragraph",
          text: "Once the installer finishes successfully, restart Debian. In VirtualBox, enable View → Auto-resize Guest Display and resize the VM window. The Debian desktop should follow."
        }
      ]
    },
    {
      id: "vmware",
      shortTitle: "VMware",
      title: "VMware tools on Debian",
      intro: "Debian provides VMware’s tools through APT. For a graphical guest, install the desktop package inside the VM. It also installs the core services.",
      diagramIds: [],
      blocks: [
        {
          type: "terminal",
          terminal: {
            id: "vmware-desktop",
            title: "Install VMware desktop tools",
            environment: "LINUX",
            lines: [
              { kind: "command", text: "sudo apt update" },
              { kind: "command", text: "sudo apt install open-vm-tools-desktop" }
            ]
          }
        },
        {
          type: "paragraph",
          text: "For a server without a desktop, install `open-vm-tools` instead. Restart Debian, then check the service in the guest."
        },
        {
          type: "terminal",
          terminal: {
            id: "vmware-service",
            title: "Check the VMware service",
            environment: "LINUX",
            lines: [
              { kind: "command", text: "systemctl is-active open-vm-tools" }
            ]
          }
        },
        {
          type: "paragraph",
          text: "An `active` result confirms that the VMware guest service is running."
        }
      ]
    }
  ]
};
