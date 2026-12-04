"use client";

import React, { useMemo, useState, useEffect } from "react";
import { NoteFileMap } from "@/components/notes/NoteFileMap";
import { Post } from "@/types/content";

import type { Locale } from "@/lib/i18n/types";
import { folderLabel, mapLabels } from "@/components/notes/mapLabels";

interface WritingIndexProps {
  posts: Post[];
  locale?: Locale;
}

export function WritingIndex({ posts, locale = "en" }: WritingIndexProps) {
  const labels = mapLabels[locale];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(posts.map((post) => post.category)))];

  // Initialize query from URL search params (e.g. ?topic=linux)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const topic = params.get("topic");
      if (topic) {
        setQuery(topic);
        const element = document.getElementById("published-field-logs");
        if (element) {
          setTimeout(() => element.scrollIntoView({ behavior: "smooth" }), 100);
        }
      }
    }
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return posts.filter((post) => {
      const inCategory = category === "All" || post.category === category;
      const haystack = [
        post.title,
        post.summary,
        post.category,
        folderLabel(post.category, locale),
        folderLabel(post.folderTitle ?? "", locale),
        ...post.tags
      ]
        .join(" ")
        .toLowerCase();
      return inCategory && (!needle || haystack.includes(needle));
    });
  }, [posts, query, category, locale]);

  return (
    <>
      <div className="writing-tools">
        <label className="search-field">
          <span className="sr-only">{labels.searchLabel}</span>
          <span className="mono" aria-hidden="true">{labels.search}</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            dir="auto"
            placeholder={labels.placeholder}
          />
        </label>
        <div className="filter-row" aria-label={labels.filters}>
          {categories.map((item) => (
            <button
              className={category === item ? "active" : ""}
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {folderLabel(item, locale)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 && (
        <NoteFileMap
          locale={locale}
          posts={filtered}
          filterKey={JSON.stringify([query.trim(), category])}
          searching={Boolean(query.trim()) || category !== "All"}
        />
      )}

      {!filtered.length ? (
        <div className="empty-state">
          <h2>{labels.empty}</h2>
        </div>
      ) : null}
    </>
  );
}
