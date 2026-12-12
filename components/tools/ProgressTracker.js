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

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setChecked(JSON.parse(saved));
    } catch {
      // If localStorage is unavailable, the tool works without saving
    }
  }, []);

  function toggle(item) {
    setChecked((prev) => {
      const next = { ...prev, [item]: !prev[item] };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  function reset() {
    setChecked({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }

  const done = useMemo(
    () => ALL_ITEMS.filter((item) => checked[item]).length,
    [checked]
  );
  const percent = Math.round((done / ALL_ITEMS.length) * 100);

  return (
    <div className="tool-panel">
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
                onChange={() => toggle(item)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      ))}

      <button type="button" className="btn btn-ghost" onClick={reset}>
        Reset Checklist
      </button>
    </div>
  );
}
