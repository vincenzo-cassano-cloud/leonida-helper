"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { guideMeta as guides } from "@/lib/guide-meta";
import { GuideCard } from "@/components/Cards";
import { getSavedGuides, getRecentGuides } from "@/components/GuideActions";

// Homepage "pick up where you left off" strip. Renders nothing
// for first-time visitors; saved/recent data never leaves the
// browser.
export default function SavedAndRecent() {
  const [saved, setSaved] = useState([]);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    const bySlug = new Map(guides.map((guide) => [guide.slug, guide]));
    setSaved(getSavedGuides().map((slug) => bySlug.get(slug)).filter(Boolean).slice(0, 3));
    setRecent(getRecentGuides().map((slug) => bySlug.get(slug)).filter(Boolean).slice(0, 3));
  }, []);

  if (saved.length === 0 && recent.length === 0) return null;

  return (
    <section className="section" aria-labelledby="continue-heading">
      <h2 className="reveal" id="continue-heading">Pick Up Where You Left Off</h2>
      <p className="sub reveal">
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
