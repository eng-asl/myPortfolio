import React from "react";
import styles from "@/app/notes/NotesIndex.module.css";
import type { Locale } from "@/lib/i18n/types";
import { WritingIndex } from "@/components/WritingIndex";
import { getSecurityNotesAsPostSummaries } from "@/data/notes/security";
import { getElectronicsNotesAsPostSummaries } from "@/data/notes/electronics";
import { getVirtualizationNotesAsPostSummaries } from "@/data/notes/virtualization";
import { getAllPosts, toPostSummary } from "@/lib/content";

export function NotesLanding({ locale }: { locale: Locale }) {
  const arabic = locale === "ar";
  const allPosts = getAllPosts().map(toPostSummary);
  const securityPosts = getSecurityNotesAsPostSummaries();
  const virtualizationPosts = getVirtualizationNotesAsPostSummaries();
  const posts = [...securityPosts, ...virtualizationPosts, ...getElectronicsNotesAsPostSummaries(), ...allPosts];

  return (
    <div className={`asl-page asl-field-notes ${arabic ? "asl-arabic-page" : ""} ${styles.notesIndex}`}>
      <section className="page-intro shell writing-intro asl-page-intro">
        <p className="eyebrow">{arabic ? "ملاحظات ميدانية" : "Field notes / reproducible methods"}</p>
        <h1>{arabic ? "شروحات لينكس وملاحظات هندسية" : "Linux Walkthroughs and Engineering Tutorials"}</h1>
        <p className="page-lede">
          {arabic
            ? "أوثّق هنا قرارات التصميم والاختبارات والمشكلات التي واجهتها في الأنظمة المدمجة ولينكس والأمن السيبراني وفلاتر والذكاء الاصطناعي."
            : "I document the commands, design decisions, tests, and failure modes behind embedded systems, Linux, cybersecurity, Flutter, and AI work."}
        </p>
      </section>

      <section
        className="shell page-section writing-index-section"
        id="published-field-logs"
        aria-labelledby="published-field-logs-title"
      >
        <div className="section-heading writing-library-heading">
          <div>
            <h2 id="published-field-logs-title">{arabic ? "الملاحظات الهندسية المنشورة" : "Published engineering notes"}</h2>
            <p className="section-intro">
              {arabic
                ? "افتح مجلدًا في الخريطة أو ابحث عن موضوع أو أداة. المقالات التفصيلية متاحة بالإنجليزية."
                : "Open a folder in the file map, or search by subject, tool, or category."}
            </p>
          </div>
          <span className="series-count mono">
            {arabic ? `${posts.length.toLocaleString("ar")} ملاحظة منشورة` : `${String(posts.length).padStart(2, "0")} PUBLISHED`}
          </span>
        </div>
        <WritingIndex locale={locale} posts={posts} />
      </section>
    </div>
  );
}
