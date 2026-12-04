import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./NoteBrowser.module.css";

interface NoteRow {
  href: string;
  title: string;
  summary: string;
  context: string;
  readingTime: number;
}

export function NoteList({ notes }: { notes: NoteRow[] }) {
  return (
    <ul className={styles.list}>
      {notes.map((note) => (
        <li key={note.href}>
          <Link href={note.href} className={styles.row}>
            <div>
              <strong>{note.title}</strong>
              <p>{note.summary}</p>
              <small>{note.context} · {note.readingTime} min read</small>
            </div>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
