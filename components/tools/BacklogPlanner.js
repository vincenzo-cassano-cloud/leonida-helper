"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-backlog-planner";
const DEFAULTS = { games: "4", hoursEach: "25", hoursWeek: "6", buffer: "20" };

function fmt(n, digits = 0) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function BacklogPlanner() {
  const [values, setValues] = useState(DEFAULTS);
  const [loaded, setLoaded] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved === "object") {
        setValues((current) => {
          const next = { ...current };
          for (const key of Object.keys(DEFAULTS)) {
            if (typeof saved[key] === "string") next[key] = saved[key];
          }
          return next;
        });
      }
    } catch {
      // Saved values are optional; ignore unreadable storage.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    } catch {
      // Storage may be unavailable; the planner still works.
    }
  }, [loaded, values]);

  const set = (key) => (event) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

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

  function reset() {
    setValues(DEFAULTS);
    setCopyMessage("");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Resetting the visible values still works without storage.
    }
  }

  const result = useMemo(() => {
    const { games, hoursEach, hoursWeek, buffer } = values;
    if ([games, hoursEach, hoursWeek, buffer].some((v) => v.trim() === "")) {
      return { empty: true };
    }
    const g = Number(games);
    const each = Number(hoursEach);
    const week = Number(hoursWeek);
    const buf = Number(buffer);
    if (![g, each, week, buf].every(Number.isFinite)) {
      return { error: "Please enter numbers only in every box." };
    }
    if (!Number.isInteger(g) || g < 1 || g > 200) {
      return {
        error:
          "Count the games you genuinely intend to finish — a whole number from 1 to 200. The ones bought in a sale and never opened don't count until you mean it.",
      };
    }
    if (each <= 0 || each > 500) {
      return {
        error:
          "Average hours per game should be your honest estimate, somewhere above 0 and up to 500. A story game might be 15–30 hours; a completionist run far more.",
      };
    }
    if (week <= 0 || week > 80) {
      return {
        error:
          "Hours per week is what you really play in a normal week, not your best holiday week. Somewhere above 0 and up to 80 keeps the plan believable.",
      };
    }
    if (buf < 0 || buf > 100) {
      return {
        error:
          "The buffer is spare time for side content, restarts and life happening. Between 0 and 100 percent; 15–25 percent suits most backlogs.",
      };
    }
    const rawHours = g * each;
    const totalHours = rawHours * (1 + buf / 100);
    const weeks = totalHours / week;
    const finish = new Date(Date.now() + weeks * 7 * 24 * 60 * 60 * 1000);
    const finishText = finish.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const months = weeks / 4.345;
    return { rawHours, totalHours, weeks, months, finishText, games: g, week };
  }, [values]);

  const hasResult = result.totalHours !== undefined;
  const numberProps = {
    type: "number",
    min: "0",
    step: "any",
    inputMode: "decimal",
    "aria-invalid": Boolean(result.error),
    "aria-describedby": result.error ? "blp-result" : undefined,
  };

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="blp-games">Games in the backlog</label>
          <input id="blp-games" {...numberProps} step="1" placeholder="e.g. 4" value={values.games} onChange={set("games")} />
        </div>
        <div className="field">
          <label htmlFor="blp-hours-each">Average hours per game</label>
          <input id="blp-hours-each" {...numberProps} placeholder="e.g. 25" value={values.hoursEach} onChange={set("hoursEach")} />
        </div>
        <div className="field">
          <label htmlFor="blp-hours-week">Playing hours per week</label>
          <input id="blp-hours-week" {...numberProps} placeholder="e.g. 6" value={values.hoursWeek} onChange={set("hoursWeek")} />
        </div>
        <div className="field">
          <label htmlFor="blp-buffer">Buffer for detours (%)</label>
          <input id="blp-buffer" {...numberProps} step="1" placeholder="e.g. 20" value={values.buffer} onChange={set("buffer")} />
        </div>
      </div>

      <div className="result-box" id="blp-result" aria-live="polite">
        {result.empty && (
          <p>
            Count only the games you truly mean to finish, guess their
            hours honestly, and use a normal week — not a holiday week.
            Your numbers are saved in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              That backlog is about{" "}
              <strong>{fmt(result.rawHours)} hours</strong> of games, or{" "}
              <strong>{fmt(result.totalHours)} hours</strong> once detours
              and restarts are allowed for. At {fmt(result.week, result.week % 1 === 0 ? 0 : 1)}{" "}
              hours a week you&apos;d clear it in roughly{" "}
              <strong>
                {fmt(result.weeks, result.weeks < 10 ? 1 : 0)} weeks
              </strong>{" "}
              (about {fmt(result.months, 1)} months), finishing around{" "}
              <strong>{result.finishText}</strong>.
            </p>
            <p className="muted">
              If that date made you wince, the fix is rarely more hours —
              it&apos;s a shorter list. Drop the games you&apos;re keeping
              out of guilt, finish one before starting the next, and let
              the buffer absorb real life instead of pretending it
              won&apos;t happen.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy backlog plan result"
          onClick={() =>
            copyResult(
              `Backlog plan: ${fmt(result.games)} games, about ${fmt(result.totalHours)} hours with buffer — roughly ${fmt(result.weeks, result.weeks < 10 ? 1 : 0)} weeks at ${fmt(result.week, result.week % 1 === 0 ? 0 : 1)} hours/week, finishing around ${result.finishText}.`
            )
          }
        >
          Copy result
        </button>
        <button type="button" className="btn btn-ghost" onClick={reset}>
          Reset
        </button>
        <span aria-live="polite">{copyMessage}</span>
      </div>
    </div>
  );
}
