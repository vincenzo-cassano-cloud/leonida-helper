"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { guideMeta as guides } from "@/lib/guide-meta";
import { GuideCard } from "@/components/Cards";
import {
  getSavedGuides,
  getRecentGuides,
  getReadGuides,
} from "@/components/GuideActions";
import ReadingProgress from "@/components/ReadingProgress";
import PersonalTools from "@/components/PersonalTools";
import { KEYS, onPersonalChange } from "@/lib/personal";

const VALID_SLUGS = guides.map((guide) => guide.slug);

export default function SavedGuidesClient() {
  const [saved, setSaved] = useState(null);
  const [recent, setRecent] = useState([]);
  const [read, setRead] = useState([]);

  useEffect(() => {
    const bySlug = new Map(guides.map((guide) => [guide.slug, guide]));
    const update = () => {
      setSaved(getSavedGuides().map((slug) => bySlug.get(slug)).filter(Boolean));
      setRecent(getRecentGuides().map((slug) => bySlug.get(slug)).filter(Boolean));
      setRead(getReadGuides().map((slug) => bySlug.get(slug)).filter(Boolean));
    };
    update();
    return onPersonalChange((key) => {
      if (
        !key ||
        key === KEYS.savedGuides ||
        key === KEYS.recentGuides ||
        key === KEYS.readGuides
      ) {
        update();
      }
    });
  }, []);

  if (saved === null) {
    return <p className="muted">Loading your saved guides…</p>;
  }

  return (
    <>
      <ReadingProgress total={guides.length} validSlugs={VALID_SLUGS} showWhenEmpty />

      <h2 className="mini-heading">Saved for later</h2>
      {saved.length > 0 ? (
        <div className="grid">
          {saved.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      ) : (
        <div className="notice">
          <p>
            Nothing saved yet. Open any guide and tap{" "}
            <strong>Save guide</strong> — it will wait for you here, stored in
            your browser only. Start with the{" "}
            <Link href="/guides/gta-6-start-here-roadmap">Start Here Roadmap</Link>,{" "}
            try the <Link href="/guide-finder">Guide Finder</Link>, or browse{" "}
            <Link href="/guides">all {guides.length} guides</Link>.
          </p>
        </div>
      )}

      {read.length > 0 && (
        <section className="section" aria-labelledby="read-heading">
          <h2 id="read-heading">Guides You&apos;ve Read</h2>
          <div className="grid">
            {read.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </section>
      )}

      {recent.length > 0 && (
        <section className="section" aria-labelledby="recent-heading">
          <h2 id="recent-heading">Recently Viewed</h2>
          <div className="grid">
            {recent.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </section>
      )}

      <PersonalTools heading="Your Favourite & Recent Tools" idPrefix="saved-tools" />
    </>
  );
}
