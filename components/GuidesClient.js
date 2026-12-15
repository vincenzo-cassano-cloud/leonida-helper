"use client";

import { useEffect, useMemo, useState } from "react";

import { GuideCard } from "@/components/Cards";

export default function GuidesClient({ guides, categories }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recommended");
  const [category, setCategory] = useState("All");

  // The guides index is a static page; a ?category= link (from
  // older bookmarks) is applied here in the browser instead of
  // forcing the whole page to render per request.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("category");
    if (param && categories.includes(param)) setCategory(param);
  }, [categories]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = guides.filter((guide) => {
      const inCategory = category === "All" || guide.category === category;
      const inSearch =
        !q ||
        guide.title.toLowerCase().includes(q) ||
        guide.description.toLowerCase().includes(q) ||
        guide.category.toLowerCase().includes(q);
      return inCategory && inSearch;
    });
    if (sort === "newest") {
      return [...list].sort((a, b) => new Date(b.updated) - new Date(a.updated));
    }
    if (sort === "az") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sort === "quick") {
      return [...list].sort((a, b) => a.readingTime - b.readingTime);
    }
    return [...list].sort(
      (a, b) => Number(b.featured || false) - Number(a.featured || false)
    );
  }, [query, category, sort]);

  return (
    <>
      <label
        htmlFor="guide-search"
        style={{ fontWeight: 700, display: "block", marginBottom: 6 }}
      >
        Search guides
      </label>
      <input
        id="guide-search"
        className="search-input"
        type="search"
        placeholder="Try: money, save, PC, settings..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className="chip-row" role="group" aria-label="Category filter">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip${category === cat ? " active" : ""}`}
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="guides-controls">
        <label htmlFor="guide-sort">Sort guides</label>
        <select
          id="guide-sort"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="recommended">Recommended</option>
          <option value="newest">Newest first</option>
          <option value="az">A to Z</option>
          <option value="quick">Quickest read</option>
        </select>
      </div>
      <p className="muted" aria-live="polite">
        {filtered.length} guide{filtered.length === 1 ? "" : "s"} found
      </p>
      {filtered.length > 0 ? (
        <div className="grid">
          {filtered.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      ) : (
        <div className="notice">
          <p>
            No guide matched that search. Try a shorter word such as money,
            save or PC, or set the category back to All.
          </p>
        </div>
      )}
    </>
  );
}
