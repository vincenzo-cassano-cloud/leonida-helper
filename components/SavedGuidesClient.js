"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { guideMeta as guides } from "@/lib/guide-meta";
import { GuideCard } from "@/components/Cards";
import { getSavedGuides, getRecentGuides } from "@/components/GuideActions";

export default function SavedGuidesClient() {
  const [saved, setSaved] = useState(null);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    const bySlug = new Map(guides.map((guide) => [guide.slug, guide]));
    setSaved(getSavedGuides().map((slug) => bySlug.get(slug)).filter(Boolean));
    setRecent(getRecentGuides().map((slug) => bySlug.get(slug)).filter(Boolean));
  }, []);

  if (saved === null) {
    return <p className="muted">Loading your saved guides…</p>;
  }

  return (
    <>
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
            <Link href="/guides/gta-6-start-here-roadmap">Start Here Roadmap</Link>{" "}
            or browse <Link href="/guides">all {guides.length} guides</Link>.
          </p>
        </div>
      )}

      {recent.length > 0 && (
        <section className="section" aria-labelledby="recent-heading">
          <h2 id="recent-heading">Recently Read</h2>
          <div className="grid">
            {recent.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
