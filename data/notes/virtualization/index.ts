import type { Post } from "@/types/content";
import type { SecurityFolderEntry, SecurityNoteEntry } from "@/types/security-notes";
import { virtualboxGuestToolsNote } from "./virtualbox-guest-tools";

export const virtualizationFolder: SecurityFolderEntry = {
  slug: "virtualization",
  title: "Virtualization",
  phaseCode: "LAB SETUP",
  summary:
    "Virtual-machine setup and guest integration notes for reproducible engineering and security labs.",
  notes: [virtualboxGuestToolsNote]
};

export function getAllVirtualizationNotes(): SecurityNoteEntry[] {
  return virtualizationFolder.notes;
}

export function getVirtualizationNote(noteSlug: string): SecurityNoteEntry | null {
  return virtualizationFolder.notes.find((note) => note.slug === noteSlug) ?? null;
}

export function getVirtualizationNotesAsPostSummaries(): Post[] {
  return getAllVirtualizationNotes().map((note) => ({
    slug: `virtualization-${note.slug}`,
    href: `/notes/virtualization/${note.slug}/`,
    folderTitle: virtualizationFolder.title,
    title: `Virtualization / ${note.title}`,
    summary: note.summary,
    category: "Virtualization",
    tags: note.tags,
    publishedAt: note.publishedAt,
    updatedAt: note.updatedAt,
    readingTime: note.readingTime,
    draft: false,
    series: "Virtualization Field Notes",
    difficulty: note.difficulty,
    content: "",
    html: ""
  }));
}
