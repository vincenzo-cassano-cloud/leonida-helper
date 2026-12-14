"use client";

import { useEffect, useState } from "react";

const SAVED_KEY = "leonida-hq-saved-guides";
const RECENT_KEY = "leonida-hq-recent-guides";

function readList(key) {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function writeList(key, list) {
  try {
    window.localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // Private mode / storage full: saving is a nicety, never an error.
  }
}

export function getSavedGuides() {
  return readList(SAVED_KEY);
}

export function getRecentGuides() {
  return readList(RECENT_KEY);
}

// Bookmark + share + print actions for a guide, and records the
// visit in "recently viewed" (localStorage only, nothing sent).
export default function GuideActions({ slug, title }) {
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setSaved(readList(SAVED_KEY).includes(slug));
    const recent = readList(RECENT_KEY).filter((item) => item !== slug);
    writeList(RECENT_KEY, [slug, ...recent].slice(0, 8));
  }, [slug]);

  function toggleSaved() {
    const list = readList(SAVED_KEY);
    const next = list.includes(slug)
      ? list.filter((item) => item !== slug)
      : [slug, ...list].slice(0, 50);
    writeList(SAVED_KEY, next);
    setSaved(next.includes(slug));
    setMessage(
      next.includes(slug)
        ? "Saved. Find it any time on the Saved Guides page."
        : "Removed from your saved guides."
    );
  }

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setMessage("Link copied — paste it anywhere to share this guide.");
    } catch {
      setMessage("Copy the address from your browser bar to share this guide.");
    }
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
      <button type="button" className="btn btn-small btn-ghost" onClick={share}>
        Share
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
