"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Homepage "pick up where you left off" strip. Renders nothing
// for first-time visitors; saved/recent data never leaves the
// browser. The guide metadata and card components are loaded
// dynamically only when this browser actually has saved/recent
// guides, so new visitors don't download them for a strip they
// will never see.
export default function SavedAndRecent() {
  const [saved, setSaved] = useState([]);
  const [recent, setRecent] = useState([]);
  const [GuideCard, setGuideCard] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      let savedSlugs = [];
      let recentSlugs = [];
      try {
        savedSlugs = JSON.parse(window.localStorage.getItem("leonida-hq-saved-guides") || "[]");
        recentSlugs = JSON.parse(window.localStorage.getItem("leonida-hq-recent-guides") || "[]");
      } catch {
        return;
      }
      if (!Array.isArray(savedSlugs)) savedSlugs = [];
      if (!Array.isArray(recentSlugs)) recentSlugs = [];
      if (savedSlugs.length === 0 && recentSlugs.length === 0) return;
      const [{ guideMeta }, cards] = await Promise.all([
        import("@/lib/guide-meta"),
        import("@/components/Cards"),
      ]);
      if (cancelled) return;
      const bySlug = new Map(guideMeta.map((guide) => [guide.slug, guide]));
      setGuideCard(() => cards.GuideCard);
      setSaved(savedSlugs.map((slug) => bySlug.get(slug)).filter(Boolean).slice(0, 3));
      setRecent(recentSlugs.map((slug) => bySlug.get(slug)).filter(Boolean).slice(0, 3));
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!GuideCard || (saved.length === 0 && recent.length === 0)) return null;

  return (
    <section className="section" aria-labelledby="continue-heading">
      <h2 className="reveal is-visible" id="continue-heading">Pick Up Where You Left Off</h2>
      <p className="sub reveal is-visible">
        Saved and recently read guides, kept in your browser only.
      </p>
      {recent.length > 0 && (
        <>
          <h3 className="mini-heading">Recently read</h3>
          <div className="grid">
            {recent.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </>
      )}
      {saved.length > 0 && (
        <>
          <h3 className="mini-heading">Saved for later</h3>
          <div className="grid">
            {saved.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
          <p style={{ marginTop: 18 }}>
            <Link href="/saved">See all your saved guides</Link>
          </p>
        </>
      )}
    </section>
  );
}
