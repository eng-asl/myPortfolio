import type { Post } from "@/types/content";
import type { SecurityFolderEntry, SecurityNoteEntry } from "@/types/security-notes";
import { ftpNote } from "./footprinting/ftp";
import { smtpNote } from "./footprinting/smtp";
import { imapPop3Note } from "./footprinting/imap-pop3";
import { metasploitNote } from "./metasploit/framework";
import { pivotingLateralMovementNote } from "./post-exploitation/pivoting-lateral-movement";
import { understandingCveNote } from "./vulnerability-management/understanding-cve";
import { meterpreterBasicsNote, callbacksHandlersNote, callbackExecutionNote, loaderAnalysisNote, msfvenomBasicsNote } from "./meterpreter/study";

// Folder order and each notes array define the public reading order.
export const securityFolders: SecurityFolderEntry[] = [
  {
    slug: "footprinting",
    title: "Footprinting",
    phaseCode: "PHASE 01",
    summary:
      "Service and protocol reconnaissance notes covering banners, default ports, configuration hardening, anonymous access, and enumeration techniques.",
    notes: [ftpNote, smtpNote, imapPop3Note]
  },
  {
    slug: "vulnerability-management",
    title: "Vulnerability Management",
    phaseCode: "ANALYSIS",
    summary:
      "Vulnerability identifiers, affected products, weakness classes, attack patterns, severity, evidence, and remediation research.",
    notes: [understandingCveNote]
  },
  {
    slug: "metasploit",
    title: "Metasploit",
    phaseCode: "TOOLKIT",
    summary:
      "Framework setup, database-backed organization, scanning, module selection, options, payload models, and service enumeration.",
    notes: [metasploitNote]
  },
  {
    slug: "msfvenom", title: "MSFVenom", phaseCode: "TOOLKIT",
    summary: "Payload formats, architecture, bad characters, encoders, NOP sleds, and analysis concepts.",
    notes: [msfvenomBasicsNote]
  },
  {
    slug: "meterpreter", title: "Meterpreter", phaseCode: "TOOLKIT",
    summary: "Session basics, callbacks and handlers, and static studies of callback execution and loader concepts.",
    notes: [meterpreterBasicsNote, callbacksHandlersNote, callbackExecutionNote, loaderAnalysisNote]
  },
  {
    slug: "post-exploitation",
    title: "Post-Exploitation",
    phaseCode: "PHASE 04",
    summary:
      "Authorized-lab notes for pivot paths, tunnels, internal routing, privilege context, and lateral movement concepts.",
    notes: [pivotingLateralMovementNote]
  }
];

export function getAllSecurityFolders(): SecurityFolderEntry[] {
  return securityFolders;
}

export function getSecurityFolder(folderSlug: string): SecurityFolderEntry | null {
  return securityFolders.find((folder) => folder.slug === folderSlug) ?? null;
}

export function getAllSecurityNotes(): SecurityNoteEntry[] {
  return securityFolders.flatMap((folder) => folder.notes);
}

export function getSecurityNote(folderSlug: string, noteSlug: string): SecurityNoteEntry | null {
  const folder = getSecurityFolder(folderSlug);
  if (!folder) return null;
  return folder.notes.find((note) => note.slug === noteSlug) ?? null;
}

export function getSecurityNotesAsPostSummaries(notes = getAllSecurityNotes()): Post[] {
  return notes.map((note) => ({
    slug: `security-${note.folderSlug}-${note.slug}`,
    href: `/notes/security/${note.folderSlug}/${note.slug}/`,
    folderTitle: note.folderTitle,
    title: `${note.folderTitle} / ${note.title}`,
    summary: note.summary,
    category: "Cybersecurity",
    tags: note.tags,
    publishedAt: note.publishedAt,
    updatedAt: note.updatedAt,
    readingTime: note.readingTime,
    draft: false,
    series: "Security Field Notes",
    difficulty: note.difficulty,
    content: "",
    html: ""
  }));
}
