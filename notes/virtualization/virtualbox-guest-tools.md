# Linux Guest Tools for VirtualBox and VMware

> Guest tools help a virtual machine work with its host. One visible change is that the guest desktop can resize when you resize the VM window.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/virtualization/virtualbox-guest-tools/
- **Markdown URL:** https://eng-asl.com/notes/virtualization/virtualbox-guest-tools.md
- **Category:** Virtualization
- **Published:** 2026-12-01
- **Updated:** 2026-12-04
- **Tags:** virtualbox, vmware, virtualization, linux, guest-additions, open-vm-tools, debian, lab-setup

## What are guest tools?

The host is the computer running the VM. The guest is the operating system inside it.

Guest tools are drivers and services installed inside the guest so it can use features the host provides, such as display resizing and clipboard sharing.

- If you run your VM in VirtualBox, use Guest Additions.
- If you run your Linux VM in VMware, use your distribution’s `open-vm-tools` package.

Follow the Debian instructions below for VirtualBox or VMware.

## VirtualBox Guest Additions on Debian

In a terminal inside the Debian VM, install the compiler and headers for its running kernel. The Guest Additions installer uses them to build its drivers.

**Install build dependencies**

```bash
$ sudo apt update
$ sudo apt install build-essential dkms linux-headers-$(uname -r)
```

In the VirtualBox window, choose Devices → Insert Guest Additions CD Image. In Debian’s file manager, open the mounted CD and open a terminal in that folder. Run the installer there.

**Install VirtualBox Guest Additions**

```bash
$ sudo sh ./VBoxLinuxAdditions.run
```

Once the installer finishes successfully, restart Debian. In VirtualBox, enable View → Auto-resize Guest Display and resize the VM window. The Debian desktop should follow.

## VMware tools on Debian

Debian provides VMware’s tools through APT. For a graphical guest, install the desktop package inside the VM. It also installs the core services.

**Install VMware desktop tools**

```bash
$ sudo apt update
$ sudo apt install open-vm-tools-desktop
```

For a server without a desktop, install `open-vm-tools` instead. Restart Debian, then check the service in the guest.

**Check the VMware service**

```bash
$ systemctl is-active open-vm-tools
```

An `active` result confirms that the VMware guest service is running.
