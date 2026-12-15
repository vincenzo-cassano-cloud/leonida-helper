"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { KEYS, readList } from "@/lib/personal";

// Homepage "pick up where you left off" strip: saved/recent
// guides, reading progress, favourite/recent tools. Renders
// nothing for first-time visitors; personal data never leaves
// the browser. Guide metadata, cards and the progress/tools
// components are loaded dynamically only when this browser
// actually has personal data, so new visitors don't download
// them for a strip they will never see.
export default function SavedAndRecent() {
  const [saved, setSaved] = useState([]);
  const [recent, setRecent] = useState([]);
  const [parts, setParts] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const savedSlugs = readList(KEYS.savedGuides);
      const recentSlugs = readList(KEYS.recentGuides);
      const hasData =
        savedSlugs.length > 0 ||
        recentSlugs.length > 0 ||
        readList(KEYS.readGuides).length > 0 ||
        readList(KEYS.favouriteTools).length > 0 ||
        readList(KEYS.recentTools).length > 0;
      if (!hasData) return;
      const [{ guideMeta }, cards, progress, personalTools] = await Promise.all([
        import("@/lib/guide-meta"),
        import("@/components/Cards"),
        import("@/components/ReadingProgress"),
        import("@/components/PersonalTools"),
      ]);
      if (cancelled) return;
      const bySlug = new Map(guideMeta.map((guide) => [guide.slug, guide]));
      setParts({
        GuideCard: cards.GuideCard,
        ReadingProgress: progress.default,
        PersonalTools: personalTools.default,
        total: guideMeta.length,
        validSlugs: guideMeta.map((guide) => guide.slug),
      });
      setSaved(savedSlugs.map((slug) => bySlug.get(slug)).filter(Boolean).slice(0, 3));
      setRecent(recentSlugs.map((slug) => bySlug.get(slug)).filter(Boolean).slice(0, 3));
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!parts) return null;
  const { GuideCard, ReadingProgress, PersonalTools, total, validSlugs } = parts;

  return (
    <section className="section" aria-labelledby="continue-heading">
      <h2 className="reveal is-visible" id="continue-heading">Pick Up Where You Left Off</h2>
      <p className="sub reveal is-visible">
        Your saved guides, reading progress and favourite tools, kept in
        your browser only.
      </p>
      <ReadingProgress total={total} validSlugs={validSlugs} />
      {recent.length > 0 && (
        <>
          <h3 className="mini-heading">Recently viewed</h3>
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
            <Link href="/saved">See everything you&apos;ve saved</Link>
          </p>
        </>
      )}
      <PersonalTools heading="Your Tools" idPrefix="home-tools" headingLevel={3} />
    </section>
  );
}
