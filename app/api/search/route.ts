import { NextResponse } from "next/server";
import { getAllPosts } from "@/lib/content";
import { getAllPrompts } from "@/lib/prompts";
import { getAllSecurityNotes } from "@/data/notes/security";
import { getAllElectronicsNotes } from "@/data/notes/electronics";
import { getAllVirtualizationNotes } from "@/data/notes/virtualization";
import { engineeringTools } from "@/data/tools";

export const dynamic = 'force-static';

export async function GET() {
  const posts = getAllPosts();
  const prompts = getAllPrompts();
  const securityNotes = getAllSecurityNotes();
  const virtualizationNotes = getAllVirtualizationNotes();

  const searchIndex = [
    ...securityNotes.map(n => ({
      type: "note",
      title: `${n.folderTitle} / ${n.title}`,
      summary: n.summary,
      url: `/notes/security/${n.folderSlug}/${n.slug}`,
      tags: n.tags
    })),
    ...virtualizationNotes.map(n => ({
      type: "note",
      title: `Virtualization / ${n.title}`,
      summary: n.summary,
      url: `/notes/virtualization/${n.slug}`,
      tags: n.tags
    })),
    ...getAllElectronicsNotes().map(n => ({
      type: "note", title: `Electronics / ${n.title}`,
      summary: n.summary, url: `/notes/electronics/${n.slug}/`, tags: n.tags
    })),
    ...posts.map(p => ({
      type: "note",
      title: p.title,
      summary: p.summary,
      url: `/notes/${p.slug}`,
      tags: p.tags
    })),
    ...prompts.map(p => ({
      type: "prompt",
      title: p.title,
      summary: p.summary,
      url: `/prompts/${p.slug}`,
      tags: p.tags
    })),
    ...engineeringTools.map(t => ({
      type: "tool",
      title: t.title,
      summary: t.description,
      url: t.href,
      tags: []
    }))
  ];

  return NextResponse.json(searchIndex);
}
