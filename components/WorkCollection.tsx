import type { Project } from "@/types/portfolio";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import { groupWork } from "@/data/work-categories";
import { mobileScreens } from "@/data/mobile-screens";
import { MobileScreenGallery } from "./MobileScreenGallery";
import { PublicImage } from "./PublicImage";
import { ClientTestimonial } from "./ClientTestimonial";
import { SocialIcon } from "./SocialIcon";
import styles from "./WorkCollection.module.css";

export function WorkCollection({ category }: { category: string }) {
  const groups = groupWork(projects).filter(group => group.id === category);
  return <>
    {groups.map(group => <section key={group.id} id={group.id} className={`${styles.collection} ${styles[group.style]}`} aria-labelledby={`${group.id}-title`}>
      <div className={styles.grid}>{group.projects.map((project: Project) => <WorkEntry key={project.slug} project={project} compact category={group.id} />)}</div>
    </section>)}
  </>;
}

export function WorkEntry({ project, compact = false, category }: { project: Project; compact?: boolean; category?: string }) {
  const interfacePreview = compact && category === "apps-ui" ? project.uiGallery?.[0] : undefined;
  const previewImage = interfacePreview?.src ?? project.image;
  const previewAlt = interfacePreview?.alt ?? `${project.title} project preview`;
  const isPlaceholder = previewImage?.includes("/placeholders/");
  const destination = `/work/${category}/${project.slug}/`;
  return <article className={styles.card} id={project.slug}>
    {project.website && !project.image ? <div className={`${styles.visual} ${styles.browser}`}>
      <div className={styles.browserBar}><span aria-hidden="true">● ● ●</span><span>{project.website}</span></div>
      <div className={styles.webIdentity}><span className={styles.kicker}>{project.slug === "biovety-website" ? "Veterinary health" : "Engineering & education"}</span><strong>{project.title}</strong><span className={styles.domain}>{project.website}</span></div>
    </div> : compact ? <Link className={styles.visual} href={destination} aria-label={`Explore ${project.title}`}><PublicImage src={previewImage} alt={previewAlt} sizesPreset="work-card" loading="lazy" /></Link> : <a className={styles.visual} href={project.image} target="_blank" rel="noreferrer" aria-label={`View ${project.title} image`}><PublicImage src={project.image} alt={`${project.title} project preview`} sizesPreset="project-detail" loading="lazy" /></a>}
    <div className={styles.body}>
      {compact && category === "apps-ui" && isPlaceholder && <p className={styles.imageNote}>Preview placeholder · app screenshots not yet added</p>}
      {compact && project.imageNote && <p className={styles.imageNote}>{project.imageNote}</p>}
      <div className={styles.entryMeta}><span>{project.website ? "Company website" : project.category}</span>{project.year && project.year !== "Client work" && <span>{project.year}</span>}</div>
      {compact && <h3><Link href={destination}>{project.title}</Link></h3>}<p>{project.description}</p>
      {compact ? <Link className={styles.action} href={destination}>Explore project <span aria-hidden="true">↗</span></Link> : <>
      {project.role && <p>{project.role}</p>}
      <ul className={styles.tags} aria-label="Project technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <p className={styles.outcome}>{project.outcome}</p>
      {project.imageNote && <p className={styles.imageNote}>{project.imageNote}</p>}
      <ProjectVideos videos={project.videos} />
      {project.testimonial && <ClientTestimonial testimonial={project.testimonial} />}
      <ProjectLinks links={project.links} />
      <ProjectImages images={project.gallery} title={project.title} />
      <ProjectScreens project={project} />
      </>}
    </div>
  </article>;
}

// The sections below are the same on every project page. Each one shows only when the project has that content,
// and everything is visible without opening anything.
function ProjectVideos({ videos }: Pick<Project, "videos">) {
  return videos?.map(video => <figure key={video.src} className={styles.video}>
    <video controls playsInline preload="metadata" poster={video.poster} aria-label={video.caption}>
      <source src={video.src} type="video/mp4" />
      Your browser does not support embedded video. <a href={video.src}>Open the project video</a>.
    </video>
    <figcaption>{video.caption}</figcaption>
  </figure>);
}

function ProjectLinks({ links = [] }: Pick<Project, "links">) {
  const branded = links.filter(link => link.icon);
  return <>
    {branded.length > 0 && <ul className={styles.iconLinks} aria-label="Project links">{branded.map(link => <li key={link.href}><a href={link.href} target="_blank" rel="noreferrer"><SocialIcon label={link.icon!} className={styles.brandIcon} /><span>{link.label}</span></a></li>)}</ul>}
    {links.filter(link => !link.icon).map(link => link.href.startsWith("#")
      ? <Link className={styles.action} key={link.href} href={`/work/recognition/${link.href}`}>{link.label}<span aria-hidden="true">↗</span></Link>
      : <a className={styles.action} key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<span aria-hidden="true">↗</span></a>)}
  </>;
}

function ProjectImages({ images, title }: { images: Project["gallery"]; title: string }) {
  if (!images?.length) return null;
  return <section className={styles.evidence} aria-label={`${title} images`}>
    {images.map(image => <a key={image.src} href={image.src} target="_blank" rel="noreferrer"><PublicImage src={image.src} alt={image.alt} sizesPreset="project-gallery" loading="lazy" /></a>)}
  </section>;
}

/** App screens cut out of the original sheets, then any sheet that has no cut-out screens. */
function ProjectScreens({ project }: { project: Project }) {
  const screens = mobileScreens[project.slug] ?? [];
  const sheets = project.uiGallery?.filter(sheet => !screens.some(screen => screen.src === sheet.src));
  return <>
    {screens.length > 0 && <section className={styles.screens} aria-label={`${project.title} app screens`}><MobileScreenGallery screens={screens} project={project.title} /></section>}
    <ProjectImages images={sheets} title={`${project.title} app design`} />
  </>;
}
