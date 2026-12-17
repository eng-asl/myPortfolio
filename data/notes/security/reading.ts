import type { DiagramSlot, NoteContentBlock, NotePart } from "@/types/security-notes";

export const p = (text: string): NoteContentBlock => ({ type: "paragraph", text });
export const h = (text: string): NoteContentBlock => ({ type: "subheading", text });
export const list = (...items: string[]): NoteContentBlock => ({ type: "bullets", items });
export const table = (id: string, columns: string[], rows: string[][]): NoteContentBlock => ({
  type: "comparison-table", id, columns, rows: rows.map(cells => ({ cells }))
});
export const figure = (id: string): NoteContentBlock => ({
  type: "diagram-embed", diagramIds: [id], hideSummary: true
});
export function diagram(id: string, partId: string, title: string, alt: string): DiagramSlot {
  const path = "/media/notes/security/figures/" + id;
  return {
    id, partId, title, alt, summary: alt, figLabel: "Figure", keyPoints: [],
    imageSrc: path + ".svg", mobileImageSrc: path + "-mobile.svg", swapPath: "public" + path + ".svg"
  };
}
export function part(id: string, title: string, blocks: NoteContentBlock[], intro = ""): NotePart {
  return {
    id, title, shortTitle: title.replace(/^\d+\.\s*/, ""), intro, blocks,
    diagramIds: blocks.flatMap(block => block.type === "diagram-embed" ? block.diagramIds : [])
  };
}
