import { publications } from "@/data/portfolio";
import { PublicImage } from "@/components/PublicImage";

// Shared publication records, used by /work and /research.
export function PublicationList() {
  return (
    <div className="publication-list">
      {publications.map((item, index) => (
        <article className="publication-record" key={item.id}>
          <div className="publication-record-index mono">
            <span>PUBLICATION_{String(index + 1).padStart(2, "0")}</span>
            <strong>{item.year}</strong>
          </div>
          <div className="publication-record-copy">
            <div
              className="publication-classification"
              aria-label="Publication classification"
            >
              {item.ranking ? (
                <span className="publication-ranking">{item.ranking}</span>
              ) : null}
              <span className="publication-type">
                {item.publicationType || "Publication"}
              </span>
            </div>
            <h3>
              <a href={item.href} target="_blank" rel="noreferrer">
                {item.title}
              </a>
            </h3>
            <p className="publication-authors">{item.authors}</p>
            <p className="publication-venue">{item.venue}</p>
            <div className="tag-row dark">
              {item.tags.map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="publication-record-meta mono">
            <span>
              {item.citedBy} {item.citedBy === 1 ? "citation" : "citations"}
            </span>
            <a href={item.href} target="_blank" rel="noreferrer">
              Open publication
            </a>
          </div>
          {item.conferenceEvidence ? (
            <a
              className="publication-conference-evidence"
              href={item.conferenceEvidence.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`View the post-conference record for ${item.title}`}
            >
              <figure>
                <PublicImage
                  src={item.conferenceEvidence.image}
                  alt={item.conferenceEvidence.alt}
                  loading="lazy"
                />
                <figcaption>
                  <span>{item.conferenceEvidence.caption}</span>
                  <strong>View the post-conference record ↗</strong>
                </figcaption>
              </figure>
            </a>
          ) : null}
        </article>
      ))}
    </div>
  );
}
