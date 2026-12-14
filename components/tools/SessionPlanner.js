"use client";

import { useEffect, useMemo, useState } from "react";

function formatDate(date) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function SessionPlanner() {
  const [goalHours, setGoalHours] = useState("40");
  const [hoursPerSession, setHoursPerSession] = useState("2");
  const [sessionsPerWeek, setSessionsPerWeek] = useState("3");
  const [today, setToday] = useState(null);

  useEffect(() => {
    setToday(new Date());
  }, []);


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

  function reset() {
    setGoalHours("40");
    setHoursPerSession("2");
    setSessionsPerWeek("3");
    setCopyMessage("");
  }

  const result = useMemo(() => {
    if (
      goalHours.trim() === "" ||
      hoursPerSession.trim() === "" ||
      sessionsPerWeek.trim() === ""
    ) {
      return { empty: true };
    }

    const goal = Number(goalHours);
    const perSession = Number(hoursPerSession);
    const perWeek = Number(sessionsPerWeek);

    if ([goal, perSession, perWeek].some((n) => !Number.isFinite(n))) {
      return { error: "Please enter numbers only in all three boxes." };
    }
    if (goal <= 0 || perSession <= 0 || perWeek <= 0) {
      return {
        error:
          "All three numbers need to be above zero. Even a short session counts, so try 0.5 for half an hour.",
      };
    }
    if (goal > 10000) {
      return {
        error:
          "That goal is over 10,000 hours. Try breaking it into a smaller target you can plan week by week.",
      };
    }
    if (perSession > 24) {
      return {
        error:
          "One session cannot be longer than 24 hours. Enter the length of a single sitting instead.",
      };
    }
    if (perWeek > 50) {
      return {
        error:
          "That is more than 50 sessions a week. Enter how many separate sittings you realistically play each week.",
      };
    }

    const sessionsNeeded = Math.ceil(goal / perSession);
    const weeksNeeded = Math.ceil(sessionsNeeded / perWeek);
    const hoursPerWeek = perSession * perWeek;
    let finishDate = null;
    if (today) {
      const daysNeeded = Math.ceil((sessionsNeeded / perWeek) * 7);
      finishDate = new Date(today);
      finishDate.setDate(finishDate.getDate() + daysNeeded);
    }

    return { sessionsNeeded, weeksNeeded, hoursPerWeek, finishDate };
  }, [goalHours, hoursPerSession, sessionsPerWeek, today]);

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="session-goal-hours">Total goal (hours)</label>
          <input
            id="session-goal-hours"
            type="number"
            min="0"
            max="10000"
            step="1"
            inputMode="decimal"
            placeholder="e.g. 40"
            aria-invalid={Boolean(result.error)}
            aria-describedby={result.error ? "session-result" : undefined}
            value={goalHours}
            onChange={(e) => setGoalHours(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="session-hours-each">Hours per session</label>
          <input
            id="session-hours-each"
            type="number"
            min="0"
            max="24"
            step="0.5"
            inputMode="decimal"
            placeholder="e.g. 2"
            aria-invalid={Boolean(result.error)}
            aria-describedby={result.error ? "session-result" : undefined}
            value={hoursPerSession}
            onChange={(e) => setHoursPerSession(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="session-per-week">Sessions per week</label>
          <input
            id="session-per-week"
            type="number"
            min="0"
            max="50"
            step="1"
            inputMode="decimal"
            placeholder="e.g. 3"
            aria-invalid={Boolean(result.error)}
            aria-describedby={result.error ? "session-result" : undefined}
            value={sessionsPerWeek}
            onChange={(e) => setSessionsPerWeek(e.target.value)}
          />
        </div>
      </div>

      <div className="result-box" id="session-result" aria-live="polite">
        {result.empty && (
          <p>
            Fill in all three boxes above and your plan will appear here. For
            example, a 40-hour goal at two hours a session, three times a
            week.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">
            {result.error}
          </p>
        )}
        {result.sessionsNeeded && (
          <>
            <p>
              You will need about{" "}
              <strong>{result.sessionsNeeded.toLocaleString("en-GB")} sessions</strong> over roughly{" "}
              <strong>
                {result.weeksNeeded.toLocaleString("en-GB")}{" "}
                {result.weeksNeeded === 1 ? "week" : "weeks"}
              </strong>
              .
            </p>
            <p>
              That is about{" "}
              <strong>
                {result.hoursPerWeek.toLocaleString("en-GB", {
                  maximumFractionDigits: 2,
                })}{" "}
                hours of play per week
              </strong>
              .
            </p>
            {result.finishDate ? (
              <p className="muted">
                If you start today and keep this pace, you would finish
                around <strong>{formatDate(result.finishDate)}</strong>. Missed
                weeks, longer sessions and breaks will move this date, so
                treat it as a guide rather than a deadline.
              </p>
            ) : (
              <p className="muted">Working out your estimated finish date…</p>
            )}
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!result.sessionsNeeded}
          aria-label="Copy session plan result"
          onClick={() =>
            copyResult(
              `Session plan: about ${result.sessionsNeeded.toLocaleString("en-GB")} sessions over roughly ${result.weeksNeeded.toLocaleString("en-GB")} ${result.weeksNeeded === 1 ? "week" : "weeks"} (${result.hoursPerWeek.toLocaleString("en-GB", { maximumFractionDigits: 2 })} hours per week)${result.finishDate ? `, finishing around ${formatDate(result.finishDate)}` : ""}.`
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
