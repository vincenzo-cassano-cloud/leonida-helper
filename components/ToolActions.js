"use client";

import { useEffect } from "react";
import { KEYS, touchList } from "@/lib/personal";
import { FavouriteToolButton, CopyLinkButton } from "@/components/PersonalBadges";

// Favourite + copy-link actions on a tool page, and records the
// visit in "recently used tools" (localStorage only).
export default function ToolActions({ slug, name }) {
  useEffect(() => {
    touchList(KEYS.recentTools, slug, 8);
  }, [slug]);

  return (
    <div className="guide-actions tool-page-actions">
      <FavouriteToolButton slug={slug} name={name} />
      <CopyLinkButton />
    </div>
  );
}
