import { publicationSource, tutorials } from "@/data/portfolio";
import { PublicationList } from "@/components/PublicationList";
import { MediaCard } from "@/components/MediaCard";

export function WorkResearchAndTeaching() {
  return <>
      <section id="publications" className="section section-ink research-record-section">
        <div className="shell research-feed">
          <div className="section-heading research-feed-heading">
            <div>
              <h2>Publications</h2>
              <p className="section-intro">
                Journal and conference papers from my Google Scholar profile,
                with publication type, ranking, year, and citation count.
              </p>
            </div>
            <div className="research-feed-actions">
              <a
                className="text-link"
                href={publicationSource.profileUrl}
                target="_blank"
                rel="noreferrer"
              >
                Open Google Scholar
              </a>
              <a
                className="btn-secondary research-tool-link"
                href="/hybrid-guard/"
                aria-label="hybrid-guard, open-source research software in development, linked to two papers under peer review"
              >
                Research tool: hybrid-guard
              </a>
            </div>
          </div>
          <PublicationList />
          <p className="publication-sync-note">
            Each record links to the paper or its Google Scholar entry.
          </p>
        </div>
      </section>

      <section id="tutorials" className="section shell">
        <div className="section-heading">
          <div>
            <h2>Technical Tutorials &amp; Workshops</h2>
            <p className="section-intro">
              Recorded lessons and workshops on ROS, embedded systems, digital
              logic, Matlab, and networking.
            </p>
          </div>
        </div>
        <div className="tutorial-grid">
          {tutorials.map((tutorial) => (
            <MediaCard item={tutorial} key={tutorial.title} />
          ))}
        </div>
      </section>
  </>;
}
