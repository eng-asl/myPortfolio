import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { getToolSearchHook } from "@/data/tool-search-hooks";
import { getCryptographyToolImage } from "@/data/cryptography-tool-images.js";
import { absoluteUrl } from "@/lib/site";
import { personId } from "@/lib/seo";
import styles from "./ToolSearchHook.module.css";

type ToolSearchHookProps = {
  slug: string;
  pathname?: string;
};

export function ToolDirectAnswer({ slug }: ToolSearchHookProps) {
  const hook = getToolSearchHook(slug);
  if (!hook) return null;

  const headingId = `${slug}-direct-answer`;

  return (
    <section className={styles.answer} aria-labelledby={headingId} data-tool-direct-answer>
      <h2 id={headingId}>{hook.primaryQuestion}</h2>
      <p>{hook.directAnswer}</p>
    </section>
  );
}

/** Everything under a tool: one example, what to watch for and three short questions. */
export function ToolSearchHook({ slug }: ToolSearchHookProps) {
  const hook = getToolSearchHook(slug);
  if (!hook) return null;

  const headingId = `${slug}-search-guide`;

  return (
    <section className={styles.layer} aria-labelledby={headingId} data-tool-search-hook>
      <h2 id={headingId}>Before you use the result</h2>
      <div className={styles.grid}>
        <section>
          <h3>{hook.scenario.title}</h3>
          <p>{hook.scenario.description}</p>
        </section>
        <section>
          <h3>What can it not tell you?</h3>
          <ul>{hook.limitations.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        {hook.questions.map((item) => (
          <article data-tool-question key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </article>
        ))}
        <section className={styles.next}>
          <h3>Where to go next</h3>
          <Link href={hook.evidence.href}>See a project I built: {hook.evidence.title}</Link>
          <Link href={hook.cta.href}>Tell me what you want to build</Link>
        </section>
      </div>
      <p className={styles.reviewed}>Checked on <time dateTime={hook.reviewedOn}>{new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${hook.reviewedOn}T00:00:00Z`))}</time></p>
    </section>
  );
}

export function ToolSearchSchema({ slug, pathname }: ToolSearchHookProps) {
  const hook = getToolSearchHook(slug);
  if (!hook) return null;

  const url = absoluteUrl(pathname ?? `/tools/${slug}/`);
  const toolsUrl = absoluteUrl("/tools/");
  const image = getCryptographyToolImage(slug);
  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "@id": `${url}#tool`,
      url,
      name: hook.seoTitle,
      description: hook.metaDescription,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any modern web browser",
      browserRequirements: "JavaScript enabled",
      isAccessibleForFree: true,
      inLanguage: "en",
      ...(image ? { image: absoluteUrl(image.path) } : {}),
      dateModified: hook.reviewedOn,
      author: { "@id": personId },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
    }} />
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#questions`,
      mainEntity: hook.questions.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    }} />
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumbs`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Engineering tools", item: toolsUrl },
        { "@type": "ListItem", position: 3, name: hook.seoTitle, item: url },
      ],
    }} />
  </>;
}
