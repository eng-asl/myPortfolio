import React from "react";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SecurityNoteWorkspace } from "@/components/notes/SecurityNoteWorkspace";
import {
  getAllVirtualizationNotes,
  getVirtualizationNote
} from "@/data/notes/virtualization";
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
  return getAllVirtualizationNotes().map((note) => ({ slug: note.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const note = getVirtualizationNote(slug);
  if (!note) return {};

  const pathname = `/notes/virtualization/${note.slug}/`;
  const markdownUrl = absoluteUrl(`/notes/virtualization/${note.slug}.md`);
  const metadata = createPageMetadata({
    title: `${note.title} (Virtualization)`,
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

export default async function VirtualizationNotePage({ params }: PageProps) {
  const { slug } = await params;
  const note = getVirtualizationNote(slug);
  if (!note) notFound();

  const pathname = `/notes/virtualization/${note.slug}/`;
  const markdownPathname = `/notes/virtualization/${note.slug}.md`;
  const breadcrumb = createBreadcrumbJsonLd([
    { name: "Home", pathname: "/" },
    { name: "Notes", pathname: "/notes/" },
    { name: "Virtualization", pathname: "/notes/virtualization/" },
    { name: note.title, pathname }
  ]);

  return (
    <div className="asl-page">
      <JsonLd
        data={createTechArticleJsonLd(note, {
          pathname,
          markdownPathname,
          articleSection: "Virtualization"
        })}
      />
      <JsonLd data={breadcrumb} />
      <SecurityNoteWorkspace
        note={note}
        navigation={{
          root: { label: "Virtualization", href: "/notes/virtualization/" },
          articleHref: pathname,
          markdownHref: markdownPathname
        }}
      />
    </div>
  );
}
