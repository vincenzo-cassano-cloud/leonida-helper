"use client";

import { useEffect, useState } from "react";
import { KEYS, readList, toggleInList, touchList, copyText } from "@/lib/personal";

export function getSavedGuides() {
  return readList(KEYS.savedGuides);
}

export function getRecentGuides() {
  return readList(KEYS.recentGuides);
}

export function getReadGuides() {
  return readList(KEYS.readGuides);
}

// Save + mark-as-read + share + copy-link + print actions for a
// guide, and records the visit in "recently viewed"
// (localStorage only, nothing sent).
export default function GuideActions({ slug, title }) {
  const [saved, setSaved] = useState(false);
  const [read, setRead] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setSaved(readList(KEYS.savedGuides).includes(slug));
    setRead(readList(KEYS.readGuides).includes(slug));
    touchList(KEYS.recentGuides, slug, 8);
  }, [slug]);

  function toggleSaved() {
    const next = toggleInList(KEYS.savedGuides, slug, 50);
    setSaved(next.includes(slug));
    setMessage(
      next.includes(slug)
        ? "Saved. Find it any time on the Saved Guides page."
        : "Removed from your saved guides."
    );
  }

  function toggleRead() {
    const next = toggleInList(KEYS.readGuides, slug, 200);
    setRead(next.includes(slug));
    setMessage(
      next.includes(slug)
        ? "Marked as read. Your progress shows on the Saved page."
        : "Marked as unread."
    );
  }

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      const ok = await copyText(url);
      setMessage(
        ok
          ? "Link copied — paste it anywhere to share this guide."
          : "Copy the address from your browser bar to share this guide."
      );
    } catch {
      setMessage("Copy the address from your browser bar to share this guide.");
    }
  }

  async function copyLink() {
    const ok = await copyText(window.location.href);
    setMessage(
      ok
        ? "Link copied — paste it anywhere to share this guide."
        : "Copy the address from your browser bar to share this guide."
    );
  }

  return (
    <div className="guide-actions">
      <button
        type="button"
        className={`btn btn-small${saved ? " btn-saved" : " btn-ghost"}`}
        onClick={toggleSaved}
        aria-pressed={saved}
      >
        <span aria-hidden="true">{saved ? "★" : "☆"}</span>{" "}
        {saved ? "Saved" : "Save guide"}
      </button>
      <button
        type="button"
        className={`btn btn-small${read ? " btn-saved" : " btn-ghost"}`}
        onClick={toggleRead}
        aria-pressed={read}
      >
        <span aria-hidden="true">{read ? "✓" : "○"}</span>{" "}
        {read ? "Read" : "Mark as read"}
      </button>
      <button type="button" className="btn btn-small btn-ghost" onClick={share}>
        Share
      </button>
      <button type="button" className="btn btn-small btn-ghost" onClick={copyLink}>
        Copy link
      </button>
      <button
        type="button"
        className="btn btn-small btn-ghost"
        onClick={() => window.print()}
      >
        Print
      </button>
      <span className="guide-actions-message" role="status" aria-live="polite">
        {message}
      </span>
    </div>
  );
}
