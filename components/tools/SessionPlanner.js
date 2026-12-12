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

    if ([goal, perSession, perWeek].some((n) => Number.isNaN(n))) {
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
            step="1"
            inputMode="decimal"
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
            step="0.5"
            inputMode="decimal"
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
            step="1"
            inputMode="decimal"
            value={sessionsPerWeek}
            onChange={(e) => setSessionsPerWeek(e.target.value)}
          />
        </div>
      </div>

      <div className="result-box" aria-live="polite">
        {result.empty && (
          <p>
            Fill in all three boxes above and your plan will appear here. For
            example, a 40-hour goal at two hours a session, three times a
            week.
          </p>
        )}
        {result.error && <p>{result.error}</p>}
        {result.sessionsNeeded && (
          <>
            <p>
              You will need about{" "}
              <strong>{result.sessionsNeeded} sessions</strong> over roughly{" "}
              <strong>
                {result.weeksNeeded}{" "}
                {result.weeksNeeded === 1 ? "week" : "weeks"}
              </strong>
              .
            </p>
            <p>
              That is about{" "}
              <strong>
                {Number.isInteger(result.hoursPerWeek)
                  ? result.hoursPerWeek
                  : result.hoursPerWeek.toFixed(1)}{" "}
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
    </div>
  );
}
