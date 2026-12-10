"use client";

import type { DiagramSlot } from "@/types/security-notes";
import { PublicImage } from "@/components/PublicImage";
import { DiagramBlueprint } from "./DiagramBlueprint";
import styles from "./SecurityNotes.module.css";

interface DiagramPlateProps {
  diagram: DiagramSlot;
  compact?: boolean;
  hideSummary?: boolean;
  hideCaption?: boolean;
  sizes?: string;
}

export function DiagramPlate({
  diagram,
  compact = false,
  hideSummary = false,
  hideCaption = false,
  sizes = "(max-width: 900px) 100vw, 760px"
}: DiagramPlateProps) {
  return (
    <figure
      className={`${styles.docFigure} ${compact ? styles.docFigureCompact : ""}`}
      data-diagram-id={diagram.id}
    >
      <div
        className={`${styles.diagramCanvas} ${
          diagram.imageSrc ? styles.diagramCanvasLightMat : styles.diagramCanvasBlueprint
        }`}
      >
        {diagram.imageSrc ? (
          <PublicImage
            src={diagram.imageSrc}
            mobileSrc={diagram.mobileImageSrc}
            alt={diagram.alt}
            className={styles.diagramImg}
            sizes={sizes}
            loading="lazy"
          />
        ) : diagram.placeholderKind ? (
          <DiagramBlueprint kind={diagram.placeholderKind} alt={diagram.alt} />
        ) : null}
      </div>

      {!hideCaption && (
        <figcaption className={styles.docFigcaption}>
          <strong className={styles.docFigureTitle}>{diagram.title}</strong>
          {!hideSummary && diagram.summary ? (
            <p className={styles.docFigureSummary}>{diagram.summary}</p>
          ) : null}
        </figcaption>
      )}
    </figure>
  );
}
