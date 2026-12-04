"use client";

import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import { ChevronDown, ChevronRight, FileText, Folder, FolderOpen } from "lucide-react";
import type { Post } from "@/types/content";
import type { Locale } from "@/lib/i18n/types";
import { folderLabel, mapLabels } from "./mapLabels";
import styles from "./NoteBrowser.module.css";

interface Branch {
  title: string;
  folders: Map<string, Branch>;
  files: Post[];
}

function branch(title: string): Branch {
  return { title, folders: new Map(), files: [] };
}

const payloadFolder = "MSFvenom & Meterpreter";
function mapFolder(post: Post) {
  if (post.category === "Cybersecurity" && ["msfvenom", "meterpreter"].includes(post.folderTitle?.toLowerCase() ?? "")) {
    return payloadFolder;
  }
  return post.folderTitle;
}

export interface MapScope {
  kind: "category" | "folder";
  title: string;
}

function groupNotes(posts: Post[], rootTitle: string, scope?: MapScope) {
  const root = branch(rootTitle);
  for (const post of posts) {
    let parent = root;
    const path = new Set([post.category, mapFolder(post)]);
    if (scope) path.delete(post.category);
    if (scope?.kind === "folder") path.clear();
    for (const name of path) {
      if (!name) continue;
      if (!parent.folders.has(name)) parent.folders.set(name, branch(name));
      parent = parent.folders.get(name)!;
    }
    parent.files.push(post);
  }
  return root;
}

function FolderTree({ root, expanded, locale }: { root: Branch; expanded: boolean; locale: Locale }) {
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});

  function children(parent: Branch, path: string[]) {
    return (
      <ul className={styles.branches}>
        {Array.from(parent.folders.values(), (folder) => {
          const nextPath = [...path, folder.title];
          const key = JSON.stringify(nextPath);
          const open = overrides[key] ?? expanded;
          const Icon = open ? FolderOpen : Folder;
          const Chevron = open ? ChevronDown : ChevronRight;
          return (
            <li key={key}>
              <button type="button" className={styles.node} aria-expanded={open}
                onClick={() => setOverrides({ ...overrides, [key]: !open })}>
                <Icon size={17} /><span dir="auto">{folderLabel(folder.title, locale)}</span><Chevron size={14} />
              </button>
              {open && children(folder, nextPath)}
            </li>
          );
        })}
        {parent.files.map((post) => (
          <li key={post.slug}>
            <Link className={styles.node} href={post.href || `/notes/${post.slug}`}>
              <FileText size={16} /><span dir="auto">{post.folderTitle ? post.title.replace(post.folderTitle + " / ", "") : post.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  return children(root, []);
}

interface MapProps {
  scope?: MapScope;
  posts: Post[];
  locale: Locale;
  searching: boolean;
  filterKey: string;
}

export function NoteFileMap({ posts, searching, filterKey, locale, scope }: MapProps) {
  const labels = mapLabels[locale];
  const root = groupNotes(posts, scope ? folderLabel(scope.title, locale) : labels.root, scope);
  const [direction, setDirection] = useState(locale === "ar" ? "rtl" : "ltr");
  const [grid, setGrid] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [collapse, setCollapse] = useState({ revision: 0, filter: "" });
  const viewport = useRef<HTMLDivElement>(null);
  const tree = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);

  function startPan(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0 ||
        (event.target as Element).closest("button, a")) return;
    const canvas = event.currentTarget;
    drag.current = { x: event.clientX, y: event.clientY, left: canvas.scrollLeft, top: canvas.scrollTop };
    canvas.setPointerCapture(event.pointerId);
  }

  function pan(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    event.currentTarget.scrollLeft = drag.current.left + drag.current.x - event.clientX;
    event.currentTarget.scrollTop = drag.current.top + drag.current.y - event.clientY;
  }

  function fit() {
    if (!tree.current || !viewport.current) return;
    setZoom(Math.min(1, viewport.current.clientWidth / tree.current.offsetWidth,
      viewport.current.clientHeight / tree.current.offsetHeight));
  }

  return (
    <section className={styles.map} aria-label={labels.name}>
      <div className={styles.controls}>
        <label>{labels.direction} <select value={direction} onChange={(event) => setDirection(event.target.value)}>
          <option value="ltr">{labels.ltr}</option>
          <option value="rtl">{labels.rtl}</option>
          <option value="top">{labels.top}</option>
        </select></label>
        {root.folders.size > 0 && (
          <button type="button" onClick={() => setCollapse({ revision: collapse.revision + 1, filter: filterKey })}>{labels.collapse}</button>
        )}
        <button type="button" aria-pressed={grid} onClick={() => setGrid(!grid)}>{labels.grid}</button>
        <div className={styles.zoom}>
          <button type="button" aria-label={labels.zoomOut} disabled={zoom <= 0.25} onClick={() => setZoom(Math.max(0.25, zoom - 0.25))}>−</button>
          <output dir="ltr">{Math.round(zoom * 100)}%</output>
          <button type="button" aria-label={labels.zoomIn} disabled={zoom >= 2} onClick={() => setZoom(Math.min(2, zoom + 0.25))}>+</button>
          <button type="button" onClick={fit}>{labels.fit}</button>
        </div>
      </div>
      <div className={styles.canvas} ref={viewport} data-grid={grid} dir={direction === "rtl" ? "rtl" : "ltr"}
        onPointerDown={startPan} onPointerMove={pan} onLostPointerCapture={() => { drag.current = null; }}
        tabIndex={0} role="region" aria-label={labels.folders}>
        <div ref={tree} className={styles.tree} data-top={direction === "top"} style={{ zoom }}>
          <span className={styles.root}>{root.title}</span>
          <FolderTree locale={locale} key={JSON.stringify([filterKey, collapse.revision])} root={root}
            expanded={searching && filterKey !== collapse.filter} />
        </div>
      </div>
    </section>
  );
}
