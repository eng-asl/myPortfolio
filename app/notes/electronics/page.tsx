import React from "react";
import { WritingIndex } from "@/components/WritingIndex";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { electronicsFolder, getElectronicsNotesAsPostSummaries } from "@/data/notes/electronics";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import styles from "@/components/notes/SecurityNotes.module.css";

export const metadata = createPageMetadata({
  title: "Electronics Field Notes",
  description: electronicsFolder.summary,
  pathname: "/notes/electronics/"
});

export default function ElectronicsNotesIndexPage() {
  const breadcrumb = createBreadcrumbJsonLd([
    { name: "Home", pathname: "/" },
    { name: "Notes", pathname: "/notes/" },
    { name: "Electronics", pathname: "/notes/electronics/" }
  ]);

  return (
    <div className="asl-page asl-field-notes">
      <JsonLd data={breadcrumb} />
      <div className={`shell ${styles.indexShell}`}>
        <nav className={styles.breadcrumbBar} aria-label="Breadcrumb">
          <Link href="/notes" className={styles.breadcrumbLink}>Notes</Link>
          <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
          <span className={styles.breadcrumbCurrent}>Electronics</span>
        </nav>

        <header className={styles.indexHero}>
          <h1>Electronics Field Notes</h1>
          <p>{electronicsFolder.summary}</p>
        </header>

        <div className={styles.folderBrowser}>
          <WritingIndex posts={getElectronicsNotesAsPostSummaries()} scope={{ kind: "folder", title: electronicsFolder.title }} />
        </div>
      </div>
    </div>
  );
}
