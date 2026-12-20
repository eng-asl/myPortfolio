"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ExternalLink,
  Download,
  FileText,
  Images,
  ShieldAlert,
  Terminal,
  Wrench
} from "lucide-react";
import type {
  DiagramSlot,
  NoteActionKind,
  NoteContentBlock,
  NotePart,
  NoteSubSection,
  SecurityNoteEntry
} from "@/types/security-notes";
import { slugifyHeading } from "@/lib/ai-markdown";
import type { NoteWindowPosition } from "./useNoteDraggable";
import MathEquation from "@/components/tools/design/MathEquation";
import { NoteTerminal } from "./NoteTerminal";
import { LAB_SECTION, NoteLab } from "./labs/NoteLab";
import { PayloadFigure } from "./PayloadFigure";
import { DiagramPlate } from "./DiagramPlate";
import { XorLab } from "./XorLab";
import { DiagramLanguageSwitcher } from "./DiagramLanguageSwitcher";
import { FloatingNoteWindow } from "./FloatingNoteWindow";
import {
  NoteTableOfContents,
  type NoteSearchItem,
  type TocItem
} from "./NoteTableOfContents";
import styles from "./SecurityNotes.module.css";

export interface NoteWorkspaceNavigation {
  root: { label: string; href: string };
  folder?: { label: string; href: string };
  articleHref: string;
  markdownHref: string;
}

interface SecurityNoteWorkspaceProps {
  note: SecurityNoteEntry;
  navigation?: NoteWorkspaceNavigation;
}

function renderCodeSegments(text: string, keyPrefix = ""): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  if (parts.length === 1) return text;
  return parts.map((segment, index) => {
    if (segment.startsWith("`") && segment.endsWith("`") && segment.length > 2) {
      return (
        <code key={`${keyPrefix}c-${index}`} className={styles.inlineCode}>
          {segment.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={`${keyPrefix}t-${index}`}>{segment}</React.Fragment>;
  });
}

function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  if (parts.length === 1) return renderCodeSegments(text);
  return parts.map((segment, index) => {
    if (segment.startsWith("**") && segment.endsWith("**") && segment.length > 4) {
      return (
        <strong key={`b-${index}`} className={styles.inlineStrong}>
          {renderCodeSegments(segment.slice(2, -2), `b-${index}-`)}
        </strong>
      );
    }
    return (
      <React.Fragment key={`r-${index}`}>
        {renderCodeSegments(segment, `r-${index}-`)}
      </React.Fragment>
    );
  });
}

function stripMarkdownTokens(text: string): string {
  return text.replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}

function buildNoteSearchIndex(note: SecurityNoteEntry): NoteSearchItem[] {
  const items: NoteSearchItem[] = [];
  const inspectorParentMap: Record<string, { targetDomId: string; sectionTitle: string }> = {};

  const indexBlocks = (
    blocks: NoteContentBlock[],
    partId: string,
    sectionTitle: string,
    keyPrefix: string
  ) => {
    blocks.forEach((block, idx) => {
      const blockKey = `${keyPrefix}-${idx}`;
      switch (block.type) {
        case "subheading": {
          const domId = block.id || slugifyHeading(block.text);
          items.push({
            id: `sub-${blockKey}`,
            kind: "SEC",
            title: block.text,
            sectionTitle,
            snippet: "",
            searchText: `${block.text} ${sectionTitle}`.toLowerCase(),
            targetDomId: domId
          });
          break;
        }
        case "paragraph": {
          const clean = stripMarkdownTokens(block.text);
          items.push({
            id: `para-${blockKey}`,
            kind: "SEC",
            title: sectionTitle,
            sectionTitle: "Article prose",
            snippet: clean.slice(0, 110) + (clean.length > 110 ? "..." : ""),
            searchText: `${clean} ${sectionTitle}`.toLowerCase(),
            targetDomId: `para-${blockKey}`
          });
          break;
        }
        case "settings-table": {
          block.rows.forEach((row, rIdx) => {
            items.push({
              id: `set-${block.id}-${rIdx}`,
              kind: "CONF",
              title: row.setting,
              sectionTitle,
              snippet: stripMarkdownTokens(row.summary),
              searchText: `${row.setting} ${row.summary} ${sectionTitle}`.toLowerCase(),
              targetDomId: `row-${block.id}-${rIdx}`,
              inspectorId: row.inspectorId
            });
          });
          break;
        }
        case "comparison-table": {
          const isCmd = /nmap|wget|diagnostics/i.test(block.id);
          block.rows.forEach((row, rIdx) => {
            const first = row.cells[0] ?? "";
            const rest = stripMarkdownTokens(row.cells.slice(1).join(" - "));
            items.push({
              id: `cmp-${block.id}-${rIdx}`,
              kind: isCmd ? "CMD" : "CONF",
              title: first,
              sectionTitle,
              snippet: rest,
              searchText: `${row.cells.join(" ")} ${sectionTitle}`.toLowerCase(),
              targetDomId: `row-${block.id}-${rIdx}`,
              inspectorId: row.inspectorId
            });
          });
          break;
        }
        case "response-codes": {
          block.codes.forEach((entry) => {
            items.push({
              id: `code-${block.id}-${entry.code}`,
              kind: "CODE",
              title: `FTP ${entry.code}`,
              sectionTitle,
              snippet: entry.meaning,
              searchText: `${entry.code} ${entry.meaning} ${sectionTitle}`.toLowerCase(),
              targetDomId: `row-${block.id}-${entry.code}`,
              inspectorId: entry.inspectorId
            });
          });
          break;
        }
        case "terminal": {
          const term = block.terminal;
          const allText = term.lines.map((l) => l.text).join(" ");
          const firstCmd =
            term.copyCommand ||
            term.lines.find((l) => l.kind === "command")?.text ||
            term.title;
          items.push({
            id: `term-${term.id}`,
            kind: "CMD",
            title: term.title || firstCmd,
            sectionTitle,
            snippet: firstCmd,
            searchText: `${term.title} ${term.copyCommand || ""} ${allText} ${sectionTitle}`.toLowerCase(),
            targetDomId: `termwrap-${term.id}`
          });
          break;
        }
        case "context-links": {
          block.links.forEach((link) => {
            if (link.inspectorId && !inspectorParentMap[link.inspectorId]) {
              inspectorParentMap[link.inspectorId] = {
                targetDomId: `trigger-${link.inspectorId}`,
                sectionTitle
              };
            }
          });
          break;
        }
        case "sub-sections": {
          block.sections.forEach((sub) => {
            indexBlocks(sub.blocks, partId, sub.shortLabel || sectionTitle, `${blockKey}-${sub.id}`);
          });
          break;
        }
        default:
          break;
      }
    });
  };

  for (const part of note.parts) {
    const cleanIntro = stripMarkdownTokens(part.takeaway || part.intro);
    items.push({
      id: `part-${part.id}`,
      kind: "SEC",
      title: part.title,
      sectionTitle: part.shortTitle,
      snippet: cleanIntro,
      searchText: `${part.title} ${part.shortTitle} ${part.takeaway || ""} ${part.intro}`.toLowerCase(),
      targetDomId: `part-${part.id}`
    });
    indexBlocks(part.blocks, part.id, part.shortTitle, part.id);
  }

  for (const entry of Object.values(note.inspectors)) {
    const parent = inspectorParentMap[entry.id];
    const targetDomId = parent?.targetDomId || (note.inlineInspectorsOnly ? `part-${entry.anchorSectionId}` : "extended-reference");
    const sectionTitle = parent?.sectionTitle || "Reference Pop-up";
    const terminals = [
      ...(entry.terminal ? [entry.terminal] : []),
      ...(entry.terminals ?? [])
    ];
    const terminalText = terminals
      .map((t) => `${t.title} ${t.copyCommand || ""} ${t.lines.map((l) => l.text).join(" ")}`)
      .join(" ");
    const tableText = (entry.tables ?? [])
      .map((tbl) => `${tbl.caption || ""} ${tbl.rows.flat().join(" ")}`)
      .join(" ");

    items.push({
      id: `insp-${entry.id}`,
      kind: "POPUP",
      title: entry.label,
      sectionTitle,
      snippet: stripMarkdownTokens(entry.shortDefinition),
      searchText: `${entry.label} ${entry.shortDefinition} ${entry.details.join(" ")} ${(entry.steps ?? []).join(" ")} ${tableText} ${terminalText} ${entry.securityNote || ""}`.toLowerCase(),
      targetDomId,
      inspectorId: entry.id
    });

    (entry.tables ?? []).forEach((tbl, tIdx) => {
      tbl.rows.forEach((row, rIdx) => {
        const keyCell = row[0] ?? "";
        const rest = stripMarkdownTokens(row.slice(1).join(" - "));
        items.push({
          id: `insprow-${entry.id}-${tIdx}-${rIdx}`,
          kind: entry.id === "vsftpd-directives-reference" ? "CONF" : "POPUP",
          title: keyCell,
          sectionTitle,
          snippet: rest,
          searchText: `${keyCell} ${rest} ${entry.label}`.toLowerCase(),
          targetDomId,
          inspectorId: entry.id
        });
      });
    });
  }

  return items;
}

function renderActionIcon(actionKind?: NoteActionKind) {
  switch (actionKind) {
    case "view-diagram":
      return <Images size={13} aria-hidden="true" />;
    case "setup-guide":
      return <Wrench size={13} aria-hidden="true" />;
    case "view-output":
    case "view-example":
      return <Terminal size={13} aria-hidden="true" />;
    case "inspect":
    default:
      return <BookOpen size={13} aria-hidden="true" />;
  }
}

export function SecurityNoteWorkspace({ note, navigation }: SecurityNoteWorkspaceProps) {
  const noteNavigation: NoteWorkspaceNavigation = navigation ?? {
    root: { label: "Security", href: "/notes/security" },
    folder: {
      label: note.folderTitle,
      href: `/notes/security/${note.folderSlug}`
    },
    articleHref: `/notes/security/${note.folderSlug}/${note.slug}/`,
    markdownHref: `/notes/security/${note.folderSlug}/${note.slug}.md`
  };
  const [activeInspectorId, setActiveInspectorId] = useState<string | null>(null);
  const [previewDiagram, setPreviewDiagram] = useState<DiagramSlot | null>(null);
  const [floatingPos, setFloatingPos] = useState<NoteWindowPosition | undefined>(undefined);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  const searchItems = useMemo(() => buildNoteSearchIndex(note), [note]);

  const diagramsById = useMemo(() => {
    const map: Record<string, DiagramSlot> = {};
    for (const diagram of note.diagrams) {
      map[diagram.id] = diagram;
    }
    return map;
  }, [note.diagrams]);

  const tocItems: TocItem[] = useMemo(() => {
    const items: TocItem[] = note.parts.map((part) => {
      if (part.tocSubheadings) {
        return {
          id: `part-${part.id}`,
          title: part.shortTitle,
          subheadings: part.tocSubheadings
        };
      }
      const subheadings: Array<{ id: string; title: string }> = [];
      for (const block of part.blocks) {
        if (block.type === "subheading" && (block.level ?? 3) === 3) {
          subheadings.push({
            id: block.id || slugifyHeading(block.text),
            title: block.text
          });
        } else if (block.type === "sub-sections") {
          for (const sub of block.sections) {
            subheadings.push({
              id: slugifyHeading(sub.title),
              title: sub.shortLabel || sub.title
            });
          }
        }
      }
      return {
        id: `part-${part.id}`,
        title: part.shortTitle,
        subheadings
      };
    });
    return note.lab ? [...items, { ...LAB_SECTION, subheadings: [] }] : items;
  }, [note.parts, note.lab]);

  const captureTrigger = (event?: React.MouseEvent<HTMLElement>) => {
    if (event?.currentTarget instanceof HTMLElement) {
      lastTriggerRef.current = event.currentTarget;
    } else if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
      lastTriggerRef.current = document.activeElement;
    }
  };

  const computePopupPosition = (
    wide: boolean,
    event?: React.MouseEvent<HTMLElement>
  ): NoteWindowPosition | undefined => {
    if (typeof window === "undefined") return undefined;
    const winW = window.innerWidth;
    const winH = window.innerHeight;
    const width = Math.min(wide ? 720 : 520, winW - 24);

    if (winW <= 720) {
      return { x: 12, y: 76 };
    }

    if (wide) {
      return {
        x: Math.max(12, Math.round((winW - width) / 2)),
        y: 84
      };
    }

    const rect = event?.currentTarget?.getBoundingClientRect?.();
    const pointerY = event && event.clientY > 0 ? event.clientY : rect?.top ?? 120;
    const x = Math.max(12, winW - width - 24);
    const y = Math.min(Math.max(76, pointerY - 36), Math.max(76, winH - 440));
    return { x, y };
  };

  const openInspector = (
    inspectorId: string,
    event?: React.MouseEvent<HTMLElement>
  ) => {
    const entry = note.inspectors[inspectorId];
    if (!entry) return;
    captureTrigger(event);
    const needsWide = Boolean(entry.diagramId || entry.tables?.length);
    const nextPos = computePopupPosition(needsWide, event);
    if (nextPos) setFloatingPos(nextPos);
    setPreviewDiagram(null);
    setActiveInspectorId(inspectorId);
  };

  const openDiagramPreview = (
    diagram: DiagramSlot,
    event?: React.MouseEvent<HTMLElement>
  ) => {
    captureTrigger(event);
    setFloatingPos({ x: Math.max(12, Math.round((window.innerWidth - 1320) / 2)), y: 24 });
    setActiveInspectorId(null);
    setPreviewDiagram(diagram);
  };

  const openFullOverviewSheet = (event?: React.MouseEvent<HTMLElement>) => {
    openDiagramPreview(
      {
        id: "ftp-overview-full-sheet",
        figLabel: "Overview Diagram",
        partId: "how-ftp-works",
        title: "FTP Complete Overview Diagram",
        summary:
          "Complete visual summary connecting Two TCP Connections (Control TCP 21 and Data Channel), Active FTP (PORT), Passive FTP (PASV), authentication, security, and anonymous access.",
        keyPoints: [
          "Control Channel runs on TCP port 21 for commands and numeric status codes.",
          "Data Channel uses a separate TCP connection (traditionally server source port 20 in Active mode when configured, or a server-advertised ephemeral port in Passive mode).",
          "Arrows in mode diagrams indicate TCP connection initiation direction, not file transfer direction."
        ],
        imageSrc: note.overviewSheetImage,
        swapPath: "public" + note.overviewSheetImage,
        alt: "Complete FTP overview diagram showing Control Channel on TCP 21, Data Channel, Active FTP, Passive FTP, authentication, security, and anonymous FTP."
      },
      event
    );
  };

  const closeFloating = () => {
    setActiveInspectorId(null);
    setPreviewDiagram(null);
    const trigger = lastTriggerRef.current;
    if (trigger && trigger.isConnected) {
      requestAnimationFrame(() => {
        trigger.focus({ preventScroll: true });
      });
    }
  };

  const handleSelectSearchHit = (hit: NoteSearchItem) => {
    if (typeof window !== "undefined") {
      const prev = document.querySelector(`.${styles.searchHitActive}`);
      if (prev) prev.classList.remove(styles.searchHitActive);

      const targetEl = document.getElementById(hit.targetDomId);
      if (targetEl) {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        targetEl.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "center"
        });
        targetEl.classList.add(styles.searchHitActive);
        if (highlightTimerRef.current !== null) {
          window.clearTimeout(highlightTimerRef.current);
        }
        highlightTimerRef.current = window.setTimeout(() => {
          targetEl.classList.remove(styles.searchHitActive);
        }, 2400);
      }
    }

    if (hit.inspectorId) {
      openInspector(hit.inspectorId);
    }
  };

  const renderSubSection = (sub: NoteSubSection) => (
    <div key={sub.id} id={sub.id} className={styles.subSectionBlock}>
      {sub.reviewLabel ? <span className={styles.reviewLabel}>{sub.reviewLabel}</span> : null}
      <h3 id={slugifyHeading(sub.title)} className={styles.docSubheading}>
        {sub.title}
      </h3>
      {sub.intro ? <p className={styles.docParagraph}>{renderInlineCode(sub.intro)}</p> : null}
      <div className={styles.blocksStack}>
        {sub.blocks.map((block, idx) => renderBlock(block, `${sub.id}-${idx}`))}
      </div>
    </div>
  );

  const renderBlock = (block: NoteContentBlock, key: string): React.ReactNode => {
    switch (block.type) {
      case "paragraph":
        return (
          <div key={key} id={`para-${key}`} className={styles.paragraphBlock}>
            <p className={styles.docParagraph} lang={block.language} dir={block.language === "ar" ? "rtl" : block.language === "en" ? "ltr" : undefined}>{renderInlineCode(block.text)}</p>
            {block.terms?.length ? (
              <div className={styles.contextLinksRow}>
                {block.terms.map((term) => (
                  <button
                    key={`${key}-${term.inspectorId}`}
                    type="button"
                    className={styles.contextBtn}
                    data-testid={`term-trigger-${term.inspectorId}`}
                    onClick={(e) => openInspector(term.inspectorId, e)}
                  >
                    {term.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        );

      case "subheading": {
        const headingId = block.id || slugifyHeading(block.text);
        return block.level === 4 ? (
          <h4 key={key} id={headingId} className={styles.docSubheading}>
            {block.text}
          </h4>
        ) : (
          <h3 key={key} id={headingId} className={styles.docSubheading}>
            {block.text}
          </h3>
        );
      }

      case "bullets":
        return (
          <div key={key} className={styles.bulletsBlock}>
            {block.lead ? <p className={styles.docParagraph}>{renderInlineCode(block.lead)}</p> : null}
            <ul className={styles.docList}>
              {block.items.map((item, idx) => (
                <li key={idx}>{renderInlineCode(item)}</li>
              ))}
            </ul>
          </div>
        );

      case "code-sample":
        return (
          <figure key={key} className={styles.codeSampleFigure}>
            <pre className={styles.codeSamplePre}>
              <code>{block.lines.join("\n")}</code>
            </pre>
            {block.caption ? (
              <figcaption className={styles.codeSampleCaption}>
                {renderInlineCode(block.caption)}
              </figcaption>
            ) : null}
          </figure>
        );

      case "equation":
        return <MathEquation key={key} tex={block.tex} />;

      case "xor-lab":
        return <XorLab key={key} caption={block.caption} />;

      case "payload-figure":
        return <PayloadFigure key={key} {...block} />;

      case "diagram-embed": {
        const items = block.diagramIds.map((id) => diagramsById[id]).filter(Boolean);
        if (!items.length) return null;
        const isPair = block.layout === "pair" && items.length > 1;
        return (
          <div key={key} className={styles.diagramEmbedWrap}>
            <div className={isPair ? styles.diagramPairGrid : styles.diagramSingleWrap}>
              {items.map((diagram) => (
                <DiagramPlate
                  key={diagram.id}
                  diagram={diagram}
                  compact={isPair}
                  hideSummary={Boolean(block.hideSummary)}
                  hideCaption={Boolean(block.hideCaption)}
                  sizes={
                    isPair ? "(max-width: 720px) 100vw, 370px" : "(max-width: 900px) 100vw, 760px"
                  }
                />
              ))}
            </div>
            {block.caption ? <p className={styles.diagramGroupCaption}>{block.caption}</p> : null}
          </div>
        );
      }

      case "diagram-language-switcher": {
        const arabicDiagram = diagramsById[block.arabicDiagramId];
        const englishDiagram = diagramsById[block.englishDiagramId];
        if (!arabicDiagram || !englishDiagram) return null;
        return (
          <DiagramLanguageSwitcher
            key={key}
            arabicDiagram={arabicDiagram}
            englishDiagram={englishDiagram}
            defaultLanguage={block.defaultLanguage ?? "ar"}
            caption={block.caption}
          />
        );
      }

      case "context-links":
        return (
          <div key={key} className={styles.contextLinksRow}>
            {block.links.map((link, idx) => {
              if (link.href) {
                return (
                  <a
                    key={`${key}-${idx}`}
                    href={link.href}
                    download={link.download || undefined}
                    target={link.download || link.href.startsWith("#") ? undefined : "_blank"}
                    rel={link.href.startsWith("#") ? undefined : "noopener noreferrer"}
                    className={styles.contextExternalLink}
                  >
                    <span>{link.label}</span>
                    {link.download ? <Download size={12} aria-hidden="true" /> : <ExternalLink size={12} aria-hidden="true" />}
                  </a>
                );
              }
              if (link.overviewSheet) {
                return (
                  <button
                    key={`${key}-overview-${idx}`}
                    type="button"
                    className={styles.contextBtn}
                    data-testid={`diagram-trigger-overview-sheet`}
                    onClick={(e) => openFullOverviewSheet(e)}
                  >
                    <Images size={13} aria-hidden="true" />
                    <span>{link.label}</span>
                  </button>
                );
              }
              if (link.diagramId) {
                const targetDiagram = diagramsById[link.diagramId];
                if (!targetDiagram) return null;
                return (
                  <button
                    key={`${key}-${link.diagramId}`}
                    type="button"
                    className={styles.contextBtn}
                    data-testid={`diagram-trigger-${link.diagramId}`}
                    onClick={(e) => openDiagramPreview(targetDiagram, e)}
                  >
                    <Images size={13} aria-hidden="true" />
                    <span>{link.label}</span>
                  </button>
                );
              }
              if (link.inspectorId && note.inspectors[link.inspectorId]) {
                return (
                  <button
                    key={`${key}-${link.inspectorId}`}
                    id={`trigger-${link.inspectorId}`}
                    type="button"
                    className={styles.contextBtn}
                    data-testid={`popup-trigger-${link.inspectorId}`}
                    onClick={(e) => openInspector(link.inspectorId!, e)}
                  >
                    {renderActionIcon(link.actionKind)}
                    <span>{link.label}</span>
                  </button>
                );
              }
              return null;
            })}
          </div>
        );

      case "callout":
        return (
          <blockquote key={key} className={styles.docNoteQuote}>
            <p className={styles.docNoteTitle}>{block.title}</p>
            {block.body.map((line, i) => (
              <p key={i}>{renderInlineCode(line)}</p>
            ))}
            {block.bullets?.length ? (
              <ul className={styles.docList}>
                {block.bullets.map((item, i) => (
                  <li key={i}>{renderInlineCode(item)}</li>
                ))}
              </ul>
            ) : null}
            {block.inspectorIds?.length ? (
              <div className={styles.contextLinksRow}>
                {block.inspectorIds.map((id) => {
                  const item = note.inspectors[id];
                  if (!item) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      className={styles.contextBtn}
                      onClick={(e) => openInspector(id, e)}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </blockquote>
        );

      case "terminal":
        return (
          <div key={key} id={`termwrap-${block.terminal.id}`} className={styles.searchTargetWrap}>
            <NoteTerminal terminal={block.terminal} />
          </div>
        );

      case "settings-table": {
        const hasActions = block.rows.some(
          (row) => Boolean(row.inspectorId && note.inspectors[row.inspectorId])
        );
        return (
          <div key={key} className={styles.tableWrap}>
            {block.title ? <p className={styles.tableCaption}>{block.title}</p> : null}
            <div className={styles.tableScroll}>
              <table className={styles.docTable}>
                <thead>
                  <tr>
                    <th>{block.settingLabel || "Setting"}</th>
                    <th>Description</th>
                    {hasActions ? <th className={styles.tableActionCol}>{block.actionLabel || "Reference"}</th> : null}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rIdx) => (
                    <tr key={row.setting} id={`row-${block.id}-${rIdx}`}>
                      <td>
                        <code className={styles.settingCode}>{row.setting}</code>
                      </td>
                      <td>{renderInlineCode(row.summary)}</td>
                      {hasActions ? (
                        <td className={styles.tableActionCell}>
                          {row.inspectorId && note.inspectors[row.inspectorId] ? (
                            <button
                              type="button"
                              className={styles.tableDetailBtn}
                              data-testid={`inspect-${row.inspectorId}`}
                              onClick={(e) => openInspector(row.inspectorId!, e)}
                            >
                              {row.actionLabel || "Inspect"}
                            </button>
                          ) : null}
                        </td>
                      ) : null}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      }

      case "comparison-table": {
        const hasActions = block.rows.some(
          (row) => Boolean(row.inspectorId && note.inspectors[row.inspectorId])
        );
        return (
          <div key={key} className={styles.tableWrap}>
            {block.title ? <p className={styles.tableCaption}>{block.title}</p> : null}
            <div className={styles.tableScroll}>
              <table className={styles.docTable} data-compact-first={block.compactFirstColumn || undefined}>
                <thead>
                  <tr>
                    {block.columns.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                    {hasActions ? <th className={styles.tableActionCol}>{block.actionLabel || "Reference"}</th> : null}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx} id={`row-${block.id}-${rIdx}`}>
                      {row.cells.map((cell, cIdx) => (
                        <td key={cIdx}>
                          {cIdx === (block.codeColumn ?? 0) ? (
                            <code className={styles.settingCode}>{cell}</code>
                          ) : (
                            renderInlineCode(cell)
                          )}
                        </td>
                      ))}
                      {hasActions ? (
                        <td className={styles.tableActionCell}>
                          {row.inspectorId && note.inspectors[row.inspectorId] ? (
                            <button
                              type="button"
                              className={styles.tableDetailBtn}
                              data-testid={`inspect-${row.inspectorId}`}
                              onClick={(e) => openInspector(row.inspectorId!, e)}
                            >
                              {row.actionLabel || "Inspect"}
                            </button>
                          ) : null}
                        </td>
                      ) : null}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      }

      case "response-codes": {
        const hasActions = block.codes.some(
          (item) => Boolean(item.inspectorId && note.inspectors[item.inspectorId])
        );
        return (
          <div key={key} className={styles.tableWrap}>
            {block.title ? <p className={styles.tableCaption}>{block.title}</p> : null}
            <div className={styles.tableScroll}>
              <table className={styles.docTable}>
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Meaning</th>
                    {hasActions ? <th className={styles.tableActionCol}>Reference</th> : null}
                  </tr>
                </thead>
                <tbody>
                  {block.codes.map((item) => (
                    <tr key={item.code} id={`row-${block.id}-${item.code}`}>
                      <td>
                        <code className={styles.settingCode}>{item.code}</code>
                      </td>
                      <td>{item.meaning}</td>
                      {hasActions ? (
                        <td className={styles.tableActionCell}>
                          {item.inspectorId && note.inspectors[item.inspectorId] ? (
                            <button
                              type="button"
                              className={styles.tableDetailBtn}
                              data-testid={`code-trigger-${item.code}`}
                              onClick={(e) => openInspector(item.inspectorId!, e)}
                            >
                              Inspect
                            </button>
                          ) : null}
                        </td>
                      ) : null}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      }

      case "risk-list":
        return (
          <div key={key} className={styles.bulletsBlock}>
            <p className={styles.docParagraph}>
              <ShieldAlert size={14} className={styles.inlineIcon} aria-hidden="true" />{" "}
              <strong>{block.title}</strong>
            </p>
            <ul className={styles.docList}>
              {block.items.map((item, idx) => (
                <li key={idx}>{renderInlineCode(item)}</li>
              ))}
            </ul>
            {block.footnote ? (
              <p className={styles.docParagraph}>{renderInlineCode(block.footnote)}</p>
            ) : null}
          </div>
        );

      case "term-chips":
        return (
          <div key={key} className={styles.contextLinksRow}>
            {block.chipIds.map((id) => {
              const entry = note.inspectors[id];
              if (!entry) return null;
              return (
                <button
                  key={id}
                  type="button"
                  className={styles.contextBtn}
                  data-testid={`term-trigger-${id}`}
                  onClick={(e) => openInspector(id, e)}
                >
                  {entry.label}
                </button>
              );
            })}
          </div>
        );

      case "steps-grid":
        return (
          <ul key={key} className={styles.docList}>
            {block.cards.map((card) => (
              <li key={card.code}>
                <strong>{card.title}:</strong> {renderInlineCode(card.body)}
              </li>
            ))}
          </ul>
        );

      case "sub-sections":
        return (
          <div key={key} className={styles.subSectionsFlow}>
            {block.sections.map((sub) => renderSubSection(sub))}
          </div>
        );
    }
  };

  const renderPartBody = (part: NotePart) => (
    <section
      key={part.id}
      id={`part-${part.id}`}
      className={styles.docSection}
      aria-labelledby={`part-heading-${part.id}`}
    >
      {part.reviewLabel ? <span className={styles.reviewLabel}>{part.reviewLabel}</span> : null}
      <h2 id={`part-heading-${part.id}`}>{part.titleMath ? <MathEquation tex={part.titleMath} inline /> : part.title}</h2>
      {part.takeaway ? (
        <p className={styles.docTakeaway}>
          <strong>Key takeaway:</strong> {renderInlineCode(part.takeaway)}
        </p>
      ) : null}
      {part.intro && <p className={styles.docSectionIntro}>{renderInlineCode(part.intro)}</p>}
      <div className={styles.blocksStack}>
        {part.blocks.map((block, idx) => renderBlock(block, `${part.id}-${idx}`))}
      </div>
    </section>
  );

  return (
    <div className={`shell ${styles.docShell}`}>
      <div className={styles.docContainer}>
        <nav className={styles.breadcrumbBar} aria-label="Breadcrumb">
          <Link href="/notes" className={styles.breadcrumbLink}>
            Notes
          </Link>
          <span className={styles.breadcrumbSep} aria-hidden="true">
            /
          </span>
          <Link href={noteNavigation.root.href} className={styles.breadcrumbLink}>
            {noteNavigation.root.label}
          </Link>
          {noteNavigation.folder ? (
            <>
              <span className={styles.breadcrumbSep} aria-hidden="true">
                /
              </span>
              <Link href={noteNavigation.folder.href} className={styles.breadcrumbLink}>
                {noteNavigation.folder.label}
              </Link>
            </>
          ) : null}
          <span className={styles.breadcrumbSep} aria-hidden="true">
            /
          </span>
          <span className={styles.breadcrumbCurrent}>{note.slug.toUpperCase()}</span>
        </nav>

        <header className={styles.docHeader}>
          <h1 className={styles.docTitle}>{note.title}</h1>
          <p className={styles.docLead}>{note.summary}</p>
          <div className={styles.docMetaRow}>
            <span>
              By <Link href="/about">Ahmed Ibrahim Asl (ASL)</Link>
            </span>
            <span aria-hidden="true">/</span>
            <span>Published {note.publishedAt}</span>
            {note.updatedAt && note.updatedAt !== note.publishedAt ? (
              <>
                <span aria-hidden="true">/</span>
                <span>Updated {note.updatedAt}</span>
              </>
            ) : null}
            <span aria-hidden="true">/</span>
            <span>{note.readingTime} min read</span>
          </div>

          <div className={styles.docActionRow}>
            <a
              href={noteNavigation.markdownHref}
              type="text/markdown"
              className={styles.contextExternalLink}
              data-testid="markdown-source-link"
            >
              <FileText size={13} aria-hidden="true" />
              <span>Markdown version (.md)</span>
            </a>
          </div>
        </header>

        <div className={styles.docLayout}>
          <NoteTableOfContents
            items={tocItems}
            searchItems={searchItems}
            onSelectSearchHit={handleSelectSearchHit}
          />

          <article className={styles.docBody} data-testid="vertical-note-article" data-folder={note.folderSlug}>
            {note.parts.map((part) => renderPartBody(part))}

            {!note.inlineInspectorsOnly && Object.keys(note.inspectors).length > 0 ? <details
              id="extended-reference"
              className={styles.extendedRefDetails}
              data-testid="extended-reference-details"
            >
              <summary className={styles.extendedRefSummary}>
                Extended reference, examples, and terminal outputs (
                {Object.keys(note.inspectors).length} entries)
              </summary>
              <div className={styles.extendedRefList}>
                {Object.values(note.inspectors).map((entry) => {
                  const terminals = [
                    ...(entry.terminal ? [entry.terminal] : []),
                    ...(entry.terminals ?? [])
                  ];
                  return (
                    <section
                      key={entry.id}
                      id={`ref-${entry.id}`}
                      className={styles.extendedRefItem}
                    >
                      <h3>{entry.label}</h3>
                      {entry.sourceLabel ? (
                        <p className={styles.floatingSourceLabel}>{entry.sourceLabel}</p>
                      ) : null}
                      <p className={styles.docParagraph}>
                        {renderInlineCode(entry.shortDefinition)}
                      </p>
                      {entry.steps?.length ? (
                        <ol className={styles.floatingStepList}>
                          {entry.steps.map((step, sIdx) => (
                            <li key={sIdx}>{renderInlineCode(step)}</li>
                          ))}
                        </ol>
                      ) : null}
                      {entry.details.length > 0 ? (
                        <ul className={styles.docList}>
                          {entry.details.map((detail, dIdx) => (
                            <li key={dIdx}>{renderInlineCode(detail)}</li>
                          ))}
                        </ul>
                      ) : null}
                      {entry.tables?.map((tbl, tIdx) => (
                        <div key={tIdx} className={styles.tableScroll}>
                          {tbl.caption ? (
                            <p className={styles.tableCaption}>{tbl.caption}</p>
                          ) : null}
                          <table className={styles.docTable}>
                            <thead>
                              <tr>
                                {tbl.columns.map((col) => (
                                  <th key={col}>{col}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {tbl.rows.map((row, rIdx) => (
                                <tr key={rIdx}>
                                  {row.map((cell, cIdx) => (
                                    <td key={cIdx}>
                                      {cIdx === 0 ? (
                                        <code className={styles.settingCode}>{cell}</code>
                                      ) : (
                                        renderInlineCode(cell)
                                      )}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ))}
                      {terminals.map((term) => (
                        <pre key={term.id} className={styles.codeSamplePre}>
                          <code>
                            {term.lines
                              .map((line) =>
                                line.kind === "command"
                                  ? `${line.prompt || "$"} ${line.text}`
                                  : line.kind === "input"
                                    ? `${line.prompt || "Input:"} ${line.text}`
                                    : line.text
                              )
                              .join("\n")}
                          </code>
                        </pre>
                      ))}
                      {entry.securityNote ? (
                        <p className={styles.docParagraph}>
                          <strong>Security note:</strong> {renderInlineCode(entry.securityNote)}
                        </p>
                      ) : null}
                    </section>
                  );
                })}
              </div>
            </details> : null}

            {(note.references?.length !== 0 || note.authorAttributionNote) && (
              <footer className={styles.docAttribution} aria-label="Attribution and references">
                <p className={styles.docParagraph}>
                  Written by <Link href="/about">Ahmed Ibrahim Asl (ASL)</Link>.{" "}
                  {note.authorAttributionNote
                    ? `${note.authorAttributionNote} `
                    : note.references === undefined ? "Authorized lab examples reference Hack The Box Academy host 10.129.14.136. " : ""}
                  Plain{" "}
                  <a
                    href={noteNavigation.markdownHref}
                    type="text/markdown"
                  >
                    Markdown version
                  </a>
                  .
                </p>
                {note.references?.length ? (
                  <>
                  <h3>Source documentation</h3>
                  <ul className={styles.docList}>
                    {note.references.map((refItem) => (
                      <li key={refItem.label}>
                        {refItem.href ? (
                          <a
                            href={refItem.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {refItem.label}
                          </a>
                        ) : (
                          <strong>{refItem.label}</strong>
                        )}
                        {refItem.detail ? `: ${refItem.detail}` : ""}
                      </li>
                    ))}
                  </ul>
                  </>
                ) : null}
              </footer>
            )}
          </article>
        </div>
        {note.lab ? <NoteLab lab={note.lab} /> : null}
      </div>

      <FloatingNoteWindow
        entry={activeInspectorId ? note.inspectors[activeInspectorId] ?? null : null}
        diagramPreview={previewDiagram}
        diagramsById={diagramsById}
        inspectors={note.inspectors}
        onSelectEntry={(id) => openInspector(id)}
        onClose={closeFloating}
        initialPosition={floatingPos}
      />
    </div>
  );
}
