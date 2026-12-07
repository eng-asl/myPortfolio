import { MediaCard } from "@/components/MediaCard";
import { teachingHighlights } from "@/data/portfolio";

type TeachingHighlightsProps = {
  id?: string;
  heading?: string;
  intro?: string;
};

/** Visual record of the Delta University TA year: lab series, student prototypes, talks and competitions. */
export function TeachingHighlights({
  id = "teaching-highlights",
  heading = "Teaching highlights",
  intro = "What the Teaching Assistant year produced: a rebuilt course with its own lab series, award-winning student prototypes, a competition final and a department talk."
}: TeachingHighlightsProps) {
  return (
    <section id={id} className="section shell">
      <div className="section-heading">
        <div>
          <h2>{heading}</h2>
          <p className="section-intro">{intro}</p>
        </div>
      </div>
      <div className="tutorial-grid">
        {teachingHighlights.map((item) => (
          <MediaCard item={item} key={item.title} />
        ))}
      </div>
    </section>
  );
}
