import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { virtualizationFolder } from "@/data/notes/virtualization";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import styles from "@/components/notes/SecurityNotes.module.css";

export const metadata = createPageMetadata({
  title: "Virtualization Field Notes",
  description: virtualizationFolder.summary,
  pathname: "/notes/virtualization/"
});

export default function VirtualizationNotesIndexPage() {
  const breadcrumb = createBreadcrumbJsonLd([
    { name: "Home", pathname: "/" },
    { name: "Notes", pathname: "/notes/" },
    { name: "Virtualization", pathname: "/notes/virtualization/" }
  ]);

  return (
    <div className="asl-page">
      <JsonLd data={breadcrumb} />
      <div className={`shell ${styles.indexShell}`}>
        <nav className={styles.breadcrumbBar} aria-label="Breadcrumb">
          <Link href="/notes" className={styles.breadcrumbLink}>Notes</Link>
          <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
          <span className={styles.breadcrumbCurrent}>Virtualization</span>
        </nav>

        <header className={styles.indexHero}>
          <h1>Virtualization Field Notes</h1>
          <p>{virtualizationFolder.summary}</p>
        </header>

        <ul className={styles.indexArticleList}>
          {virtualizationFolder.notes.map((note) => (
            <li key={note.slug} className={styles.indexArticleItem}>
              <Link
                href={`/notes/virtualization/${note.slug}`}
                className={styles.indexArticleLink}
              >
                <div>
                  <strong>{note.title}</strong>
                  <p className={styles.indexArticleSummary}>{note.summary}</p>
                  <span className={styles.indexArticleMeta}>
                    {note.protocolBadge} / {note.readingTime} min read
                  </span>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
