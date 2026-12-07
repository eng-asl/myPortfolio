import type { Post } from "@/types/content";
import type { SecurityFolderEntry, SecurityNoteEntry } from "@/types/security-notes";
import { rmsPeakAverageNote } from "./rms-peak-average";

export const electronicsFolder: SecurityFolderEntry = {
  slug: "electronics",
  title: "Electronics",
  phaseCode: "FUNDAMENTALS",
  summary:
    "Voltage, current, waveforms and circuit fundamentals explained step by step.",
  notes: [rmsPeakAverageNote]
};

export function getAllElectronicsNotes(): SecurityNoteEntry[] {
  return electronicsFolder.notes;
}

export function getElectronicsNote(noteSlug: string): SecurityNoteEntry | null {
  return electronicsFolder.notes.find((note) => note.slug === noteSlug) ?? null;
}

export function getElectronicsNotesAsPostSummaries(): Post[] {
  return getAllElectronicsNotes().map((note) => ({
    slug: `electronics-${note.slug}`,
    href: `/notes/electronics/${note.slug}/`,
    folderTitle: electronicsFolder.title,
    title: `Electronics / ${note.title}`,
    summary: note.summary,
    category: "Electronics",
    tags: note.tags,
    publishedAt: note.publishedAt,
    updatedAt: note.updatedAt,
    readingTime: note.readingTime,
    draft: false,
    series: "Electronics Field Notes",
    difficulty: note.difficulty,
    content: "",
    html: ""
  }));
}
