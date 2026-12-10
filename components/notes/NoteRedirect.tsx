import Link from "next/link";
import type { Metadata } from "next";

interface NoteRedirectProps {
  destination: string;
  label: string;
}

/** Metadata for a retired note URL: not indexed, canonical points at the new page. */
export function noteRedirectMetadata(title: string, destination: string): Metadata {
  return {
    title,
    alternates: { canonical: destination.replace(/#.*$/, "") },
    robots: { index: false, follow: true }
  };
}

/** Static-export friendly redirect for a note that moved to a new URL. */
export function NoteRedirect({ destination, label }: NoteRedirectProps) {
  return (
    <main className="shell">
      <meta httpEquiv="refresh" content={`0;url=${destination}`} />
      <p>This note moved. Continue to <Link href={destination}>{label}</Link>.</p>
    </main>
  );
}
