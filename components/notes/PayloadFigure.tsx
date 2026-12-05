import { PublicImage } from "@/components/PublicImage";
import type { NoteContentBlock } from "@/types/security-notes";
import styles from "./SecurityNotes.module.css";

type FigureProps = Extract<NoteContentBlock, { type: "payload-figure" }>;

export function PayloadFigure({ variant, description }: FigureProps) {
  if (variant === "names") {
    return (
      <figure className={styles.payloadIllustration}>
        <PublicImage
          src="/media/notes/security/metasploit/framework/payload-names.webp"
          alt={description}
          sizes="(max-width: 900px) 100vw, 760px"
        />
      </figure>
    );
  }

  const staged = variant === "staged";
  const transfers = staged
    ? [
        { unit: "Stager", label: "1. Initial delivery" },
        { unit: "Stage", label: "2. Main payload" }
      ]
    : [{ unit: "Complete payload", label: "Single delivery" }];

  const endpoint = (title: string) => (
    <div className={styles.payloadEndpoint}>
      <strong>{title}</strong>
      {transfers.map(({ unit }) => (
        <span key={unit} className={styles.payloadUnit}>{unit}</span>
      ))}
    </div>
  );

  return (
    <figure className={styles.payloadFigure} role="img" aria-label={description} dir="ltr">
      <div className={styles.payloadFlow} data-staged={staged} aria-hidden="true">
        {endpoint("Source")}
        <div className={styles.payloadTransfers}>
          {transfers.map(({ label }) => (
            <div key={label} className={styles.payloadTransfer}>
              <span>{label}</span>
              <i className={styles.payloadArrow} />
            </div>
          ))}
        </div>
        {endpoint("Target")}
      </div>
      <figcaption aria-hidden="true">
        {staged ? "The payload is delivered in two separate parts." : "The entire payload is delivered as a single unit."}
      </figcaption>
    </figure>
  );
}
