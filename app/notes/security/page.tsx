import React from "react";
import { WritingIndex } from "@/components/WritingIndex";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { getSecurityNotesAsPostSummaries } from "@/data/notes/security";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import styles from "@/components/notes/SecurityNotes.module.css";

export const metadata = createPageMetadata({
  title: "Security Field Notes",
  description:
    "Structured cybersecurity notes organized by phase and protocol, starting with Footprinting and FTP (vsFTPd).",
  pathname: "/notes/security/"
});

export default function SecurityNotesIndexPage() {
  const breadcrumb = createBreadcrumbJsonLd([
    { name: "Home", pathname: "/" },
    { name: "Notes", pathname: "/notes/" },
    { name: "Security", pathname: "/notes/security/" }
  ]);

  return (
    <div className="asl-page asl-field-notes">
      <JsonLd data={breadcrumb} />
      <div className={`shell ${styles.indexShell}`}>
        <nav className={styles.breadcrumbBar} aria-label="Breadcrumb">
          <Link href="/notes" className={styles.breadcrumbLink}>
            Notes
          </Link>
          <span className={styles.breadcrumbSep} aria-hidden="true">
            /
          </span>
          <span className={styles.breadcrumbCurrent}>Security</span>
        </nav>

        <header className={styles.indexHero}>
          <h1>Security Field Notes</h1>
          <p>
            Technical notes organized by assessment phase, covering protocol architecture, server
            configuration, enumeration commands, and verification techniques.
          </p>
        </header>

        <div className={styles.folderBrowser}>
          <WritingIndex posts={getSecurityNotesAsPostSummaries()} scope={{ kind: "category", title: "Cybersecurity" }} />
        </div>
      </div>
    </div>
  );
}
