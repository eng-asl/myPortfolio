import type { SecurityNoteEntry, StudyDiagramKind } from "@/types/security-notes";

export function attachStudyDiagram(note: SecurityNoteEntry, partId: string, kind: StudyDiagramKind, title: string, alt: string, disableZoom = false) {
  const part = note.parts.find(item => item.id === partId);
  if (!part) throw new Error(`Missing diagram destination: ${note.slug}/${partId}`);
  const id = `${note.slug}-${kind}`;
  note.diagrams.push({ id, partId, title, figLabel: "Concept map", summary: alt, keyPoints: [], placeholderKind: kind, swapPath: "components/notes/StudyDiagram.tsx", alt });
  part.diagramIds.push(id);
  part.blocks.unshift({ type: "diagram-embed", diagramIds: [id], layout: "single", disableZoom });
}
