"use client";

import { useEffect, useMemo, useState } from "react";

const GROUPS = [
  {
    title: "Story",
    items: [
      "Started the story and learned the controls",
      "Finished the first part of the story",
      "Finished the middle part of the story",
      "Finished the final part of the story",
      "Completed the whole story",
    ],
  },
  {
    title: "Side Activities",
    items: [
      "Started side missions",
      "Finished half of the side activities",
      "Finished all side activities",
      "Explored random events and encounters",
    ],
  },
  {
    title: "Collectibles",
    items: [
      "Made an area-by-area collectibles plan",
      "Finished the first area",
      "Collected half of the collectibles",
      "Collected all collectibles",
    ],
  },
  {
    title: "Vehicles & Exploration",
    items: [
      "Made a list of favourite vehicles",
      "Found at least one vehicle in every class",
      "Explored most areas of the map",
      "Reached my vehicle collection target",
    ],
  },
  {
    title: "Trophies & Completion",
    items: [
      "Read the trophy list in the console menu",
      "Earned half of the trophies",
      "Confirmed 100% in the game's progress menu",
    ],
  },
];

const STORAGE_KEY = "leonida-helper-progress-v1";
const ALL_ITEMS = GROUPS.flatMap((group) => group.items);

export default function ProgressTracker() {
  const [checked, setChecked] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState("");

  const [copyMessage, setCopyMessage] = useState("");

  async function copyResult(text) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("no clipboard");
      await navigator.clipboard.writeText(text);
      setCopyMessage("Result copied.");
    } catch {
      try {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(area);
        setCopyMessage(
          copied
            ? "Result copied."
            : "Copy did not work here — select the result text and copy it manually."
        );
      } catch {
        setCopyMessage(
          "Copy did not work here — select the result text and copy it manually."
        );
      }
    }
  }

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Only restore known checklist items ticked with a true value, so
        // corrupted or hand-edited storage cannot break the counts.
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          const restored = {};
          for (const item of ALL_ITEMS) {
            if (parsed[item] === true) restored[item] = true;
          }
          setChecked(restored);
        }
      }
    } catch {
      // If localStorage is unavailable, the tool works without saving
    }
    setLoaded(true);
  }, []);

  function toggle(item) {
    const next = { ...checked, [item]: !checked[item] };
    if (!next[item]) delete next[item];
    setChecked(next);
    setStatus("");
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Private mode etc.: ticks still work for this visit.
    }
  }

  function reset() {
    setChecked({});
    setCopyMessage("");
    setStatus("Checklist reset. Every item is unticked.");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // The visible checklist is reset even if storage is unavailable.
    }
  }

  const done = useMemo(
    () => ALL_ITEMS.filter((item) => checked[item]).length,
    [checked]
  );
  const percent =
    ALL_ITEMS.length > 0 ? Math.round((done / ALL_ITEMS.length) * 100) : 0;

  return (
    <div className="tool-panel" aria-busy={!loaded}>
      <div className="stat-row">
        <div className="stat">
          <strong>{percent}%</strong>
          <span>Your checklist progress</span>
        </div>
        <div className="stat">
          <strong>
            {done} / {ALL_ITEMS.length}
          </strong>
          <span>Tasks completed</span>
        </div>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Checklist progress"
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
      <p className="muted">
        This is your own checklist, not the game's official record. Confirm real
        progress in the game menu. Ticked items are saved only in this
        browser.
      </p>
      {!loaded && <p className="muted">Loading your saved checklist…</p>}
      {loaded && done === 0 && (
        <p className="muted">
          Nothing ticked yet — tick your first item below and it will be
          remembered in this browser.
        </p>
      )}

      {GROUPS.map((group) => (
        <div className="check-group" key={group.title}>
          <h3>{group.title}</h3>
          {group.items.map((item) => (
            <label
              key={item}
              className={`check-item${checked[item] ? " done" : ""}`}
            >
              <input
                type="checkbox"
                checked={Boolean(checked[item])}
                disabled={!loaded}
                onChange={() => toggle(item)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      ))}

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!loaded}
          aria-label="Copy checklist progress summary"
          onClick={() =>
            copyResult(
              [
                `Checklist progress: ${done} of ${ALL_ITEMS.length} done (${percent}%).`,
                ...ALL_ITEMS.filter((item) => checked[item]).map(
                  (item) => `- Done: ${item}`
                ),
              ].join("\n")
            )
          }
        >
          Copy result
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          disabled={!loaded || done === 0}
          onClick={reset}
        >
          Reset Checklist
        </button>
        <span aria-live="polite">{copyMessage || status}</span>
      </div>
    </div>
  );
}
