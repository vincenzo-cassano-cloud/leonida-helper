"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { guideMeta as guides } from "@/lib/guide-meta";
import { tools } from "@/lib/tools";
import { GuideCard, ToolCard } from "@/components/Cards";

const SUGGESTIONS = ["money", "save", "PC", "settings", "tracker", "download", "controller", "budget"];

function score(text, terms) {
  const haystack = text.toLowerCase();
  return terms.reduce((total, term) => total + (haystack.includes(term) ? 1 : 0), 0);
}

// Instant search across guides and tools. Works with multi-word
// queries, ranks title matches first, and keeps the URL in sync
// so results can be shared.
export default function SearchClient() {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  // Static page: pick up ?q= from the URL in the browser. Only
  // autofocus when the visitor arrived with a query (hero search
  // or Ctrl+K), so mobile keyboards and screen readers are not
  // hijacked on a plain visit.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("q") || "";
    if (param) {
      setQuery(param);
      inputRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    const url = query.trim()
      ? `/search?q=${encodeURIComponent(query.trim())}`
      : "/search";
    window.history.replaceState(null, "", url);
  }, [query]);

  const { matchedGuides, matchedTools } = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return { matchedGuides: [], matchedTools: [] };
    const guideResults = guides
      .map((guide) => ({
        guide,
        points:
          score(guide.title, terms) * 3 +
          score(guide.category, terms) * 2 +
          score(guide.description, terms),
      }))
      .filter((entry) => entry.points > 0)
      .sort((a, b) => b.points - a.points)
      .map((entry) => entry.guide);
    const toolResults = tools
      .map((tool) => ({
        tool,
        points:
          score(tool.name, terms) * 3 +
          score(tool.tagline, terms) * 2 +
          score(tool.description, terms),
      }))
      .filter((entry) => entry.points > 0)
      .sort((a, b) => b.points - a.points)
      .map((entry) => entry.tool);
    return { matchedGuides: guideResults, matchedTools: toolResults };
  }, [query]);

  const total = matchedGuides.length + matchedTools.length;
  const searching = query.trim().length > 0;

  return (
    <>
      <form
        role="search"
        className="hero-search"
        onSubmit={(event) => event.preventDefault()}
      >
        <label htmlFor="site-search" className="visually-hidden">
          Search guides and tools
        </label>
        <input
          ref={inputRef}
          id="site-search"
          name="q"
          type="search"
          className="search-input"
          placeholder="Try: money, save, PC, settings, tracker..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
        />
        {searching && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setQuery("")}
          >
            Clear
          </button>
        )}
      </form>

      <div className="chip-row" aria-label="Suggested searches">
        {SUGGESTIONS.map((word) => (
          <button
            key={word}
            type="button"
            className={`chip${query === word ? " active" : ""}`}
            onClick={() => setQuery(word)}
            aria-pressed={query === word}
          >
            {word}
          </button>
        ))}
      </div>

      {!searching && (
        <div className="notice" style={{ marginTop: 24 }}>
          <p>
            Start typing to search all {guides.length} guides and{" "}
            {tools.length} tools at once. Results update as you type — try a
            topic like money or settings, or a job like tracker. Tip: press{" "}
            <kbd>Ctrl</kbd> + <kbd>K</kbd> anywhere on the site to jump here.
          </p>
        </div>
      )}

      {searching && (
        <p className="muted" aria-live="polite" style={{ marginTop: 20 }}>
          {total} result{total === 1 ? "" : "s"} for &quot;{query.trim()}&quot;
        </p>
      )}

      {searching && total === 0 && (
        <div className="notice" style={{ marginTop: 16 }}>
          <p>
            Nothing matched that. Try a shorter word such as money, save, PC
            or settings, or browse <Link href="/guides">all guides</Link> and{" "}
            <Link href="/tools">all tools</Link>.
          </p>
        </div>
      )}

      {matchedTools.length > 0 && (
        <>
          <h2 style={{ marginTop: 36 }}>Tools ({matchedTools.length})</h2>
          <div className="grid">
            {matchedTools.slice(0, 12).map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </>
      )}

      {matchedGuides.length > 0 && (
        <>
          <h2 style={{ marginTop: 36 }}>Guides ({matchedGuides.length})</h2>
          <div className="grid">
            {matchedGuides.slice(0, 24).map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
