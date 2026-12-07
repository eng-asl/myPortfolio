import React from "react";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SecurityNoteWorkspace } from "@/components/notes/SecurityNoteWorkspace";
import {
  getAllElectronicsNotes,
  getElectronicsNote
} from "@/data/notes/electronics";
import {
  createBreadcrumbJsonLd,
  createPageMetadata,
  createTechArticleJsonLd
} from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllElectronicsNotes().map((note) => ({ slug: note.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const note = getElectronicsNote(slug);
  if (!note) return {};

  const pathname = `/notes/electronics/${note.slug}/`;
  const markdownUrl = absoluteUrl(`/notes/electronics/${note.slug}.md`);
  const metadata = createPageMetadata({
    title: `${note.title} (Electronics)`,
    description: note.summary,
    pathname,
    image: note.overviewSheetImage
  });

  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      types: { "text/markdown": markdownUrl }
    },
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: note.publishedAt,
      modifiedTime: note.updatedAt || note.publishedAt,
      authors: [absoluteUrl("/about/")],
      tags: note.tags
    }
  };
}

export default async function ElectronicsNotePage({ params }: PageProps) {
  const { slug } = await params;
  const note = getElectronicsNote(slug);
  if (!note) notFound();

  const pathname = `/notes/electronics/${note.slug}/`;
  const markdownPathname = `/notes/electronics/${note.slug}.md`;
  const breadcrumb = createBreadcrumbJsonLd([
    { name: "Home", pathname: "/" },
    { name: "Notes", pathname: "/notes/" },
    { name: "Electronics", pathname: "/notes/electronics/" },
    { name: note.title, pathname }
  ]);

  return (
    <div className="asl-page">
      <JsonLd
        data={createTechArticleJsonLd(note, {
          pathname,
          markdownPathname,
          articleSection: "Electronics"
        })}
      />
      <JsonLd data={breadcrumb} />
      <SecurityNoteWorkspace
        note={note}
        navigation={{
          root: { label: "Electronics", href: "/notes/electronics/" },
          articleHref: pathname,
          markdownHref: markdownPathname
        }}
      />
    </div>
  );
}
