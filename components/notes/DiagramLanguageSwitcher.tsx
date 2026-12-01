"use client";

import { useState } from "react";
import type { DiagramSlot } from "@/types/security-notes";
import { DiagramPlate } from "./DiagramPlate";
import styles from "./SecurityNotes.module.css";

type DiagramLanguage = "ar" | "en";

interface DiagramLanguageSwitcherProps {
  arabicDiagram: DiagramSlot;
  englishDiagram: DiagramSlot;
  defaultLanguage?: DiagramLanguage;
  caption?: string;
  onZoomDiagram?: (diagram: DiagramSlot, event?: React.MouseEvent<HTMLElement>) => void;
}

export function DiagramLanguageSwitcher({
  arabicDiagram,
  englishDiagram,
  defaultLanguage = "ar",
  caption,
  onZoomDiagram
}: DiagramLanguageSwitcherProps) {
  const [language, setLanguage] = useState<DiagramLanguage>(defaultLanguage);
  const activeDiagram = language === "ar" ? arabicDiagram : englishDiagram;

  return (
    <section className={styles.diagramLanguageBlock} aria-label="Vulnerability taxonomy visual language">
      <div className={styles.diagramLanguageBar}>
        <p className={styles.diagramLanguageLabel}>Visual language</p>
        <div className={styles.diagramLanguageTabs} role="group" aria-label="Choose visual language">
          <button
            type="button"
            className={language === "ar" ? styles.diagramLanguageTabActive : styles.diagramLanguageTab}
            aria-pressed={language === "ar"}
            onClick={() => setLanguage("ar")}
          >العربية</button>
          <button
            type="button"
            className={language === "en" ? styles.diagramLanguageTabActive : styles.diagramLanguageTab}
            aria-pressed={language === "en"}
            onClick={() => setLanguage("en")}
          >English</button>
        </div>
      </div>
      <DiagramPlate
        diagram={activeDiagram}
        onZoomDiagram={onZoomDiagram}
        sizes="(max-width: 900px) 100vw, 900px"
      />
      {caption ? <p className={styles.diagramGroupCaption}>{caption}</p> : null}
    </section>
  );
}
