"use client";

import { useEffect, useState } from "react";
import { tools } from "@/lib/tools";
import { ToolCard } from "@/components/Cards";
import { KEYS, readList, onPersonalChange } from "@/lib/personal";

// "Your tools" strip: favourite + recently used tools, from
// localStorage only. Renders nothing for visitors with no data,
// so first-time visitors see the plain page.
export default function PersonalTools({ heading = "Your Tools", idPrefix = "your-tools", headingLevel = 2 }) {
  const [favourites, setFavourites] = useState([]);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    const bySlug = new Map(tools.map((tool) => [tool.slug, tool]));
    const update = () => {
      setFavourites(readList(KEYS.favouriteTools).map((slug) => bySlug.get(slug)).filter(Boolean));
      setRecent(readList(KEYS.recentTools).map((slug) => bySlug.get(slug)).filter(Boolean).slice(0, 3));
    };
    update();
    return onPersonalChange((key) => {
      if (!key || key === KEYS.favouriteTools || key === KEYS.recentTools) update();
    });
  }, []);

  if (favourites.length === 0 && recent.length === 0) return null;

  const SubHeading = headingLevel === 3 ? "h4" : "h3";
  const recentOnly = recent.filter(
    (tool) => !favourites.some((fav) => fav.slug === tool.slug)
  );

  return (
    <section className="section personal-tools" aria-labelledby={`${idPrefix}-heading`}>
      {headingLevel === 3 ? (
        <h3 className="mini-heading" id={`${idPrefix}-heading`}>{heading}</h3>
      ) : (
        <h2 id={`${idPrefix}-heading`}>{heading}</h2>
      )}
      <p className="sub">
        Favourite and recently used tools, kept in your browser only.
        Tap the star on any tool to pin it here.
      </p>
      {favourites.length > 0 && (
        <>
          <SubHeading className="mini-heading">Favourite tools</SubHeading>
          <div className="grid">
            {favourites.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </>
      )}
      {recentOnly.length > 0 && (
        <>
          <SubHeading className="mini-heading">Recently used</SubHeading>
          <div className="grid">
            {recentOnly.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
