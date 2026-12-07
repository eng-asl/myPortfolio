import { PublicImage } from "@/components/PublicImage";
import type { Tutorial } from "@/types/portfolio";

type MediaCardProps = {
  item: Tutorial;
  actionLabel?: string;
};

/** Image-led link card shared by the tutorials grid and the teaching highlights. */
export function MediaCard({ item, actionLabel = "Watch session" }: MediaCardProps) {
  return (
    <a className="tutorial-card" href={item.href} target="_blank" rel="noreferrer">
      <PublicImage src={item.image} alt={`${item.title} cover`} loading="lazy" />
      <div>
        <div className="tag-row">
          {item.tags.map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <span className="text-link">{item.actionLabel ?? actionLabel}</span>
      </div>
    </a>
  );
}
