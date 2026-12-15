"use client";

import { useEffect, useState } from "react";
import {
  KEYS,
  readList,
  toggleInList,
  onPersonalChange,
  copyText,
} from "@/lib/personal";

// Small client islands used inside otherwise server-rendered
// cards. They render nothing until mounted, so server HTML and
// JS-off visitors see the plain card with no layout shift beyond
// a badge appearing.

export function ReadBadge({ slug }) {
  const [read, setRead] = useState(false);

  useEffect(() => {
    const update = () => setRead(readList(KEYS.readGuides).includes(slug));
    update();
    return onPersonalChange((key) => {
      if (!key || key === KEYS.readGuides) update();
    });
  }, [slug]);

  if (!read) return null;
  return (
    <span className="read-badge">
      <span aria-hidden="true">✓</span> Read
    </span>
  );
}

export function FavouriteToolButton({ slug, name, compact = false }) {
  const [favourite, setFavourite] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const update = () => setFavourite(readList(KEYS.favouriteTools).includes(slug));
    update();
    return onPersonalChange((key) => {
      if (!key || key === KEYS.favouriteTools) update();
    });
  }, [slug]);

  function toggle() {
    const next = toggleInList(KEYS.favouriteTools, slug, 14);
    const nowFavourite = next.includes(slug);
    setFavourite(nowFavourite);
    setMessage(
      nowFavourite
        ? `${name} added to your favourite tools.`
        : `${name} removed from your favourite tools.`
    );
  }

  return (
    <>
      <button
        type="button"
        className={`fav-button${favourite ? " is-favourite" : ""}${compact ? " fav-button-compact" : ""}`}
        onClick={toggle}
        aria-pressed={favourite}
        aria-label={
          favourite
            ? `Remove ${name} from favourite tools`
            : `Add ${name} to favourite tools`
        }
        title={favourite ? "Remove from favourites" : "Add to favourites"}
      >
        <span aria-hidden="true">{favourite ? "★" : "☆"}</span>
        {compact ? null : <span>{favourite ? "Favourited" : "Favourite"}</span>}
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">
        {message}
      </span>
    </>
  );
}

// Explicit copy-link (separate from the Web Share sheet): copies
// the current page address and confirms inline.
export function CopyLinkButton({ label = "Copy link", className = "btn btn-small btn-ghost" }) {
  const [message, setMessage] = useState("");

  async function copy() {
    const ok = await copyText(window.location.href);
    setMessage(
      ok
        ? "Link copied — paste it anywhere to share this page."
        : "Copy the address from your browser bar to share this page."
    );
  }

  return (
    <>
      <button type="button" className={className} onClick={copy}>
        {label}
      </button>
      <span className="guide-actions-message" role="status" aria-live="polite">
        {message}
      </span>
    </>
  );
}
