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

export default function CompletionPace() {
  const [current, setCurrent] = useState("25");
  const [target, setTarget] = useState("100");
  const [perSession, setPerSession] = useState("2");
  const [sessionsPerWeek, setSessionsPerWeek] = useState("3");
  const [today, setToday] = useState(null);

  useEffect(() => {
    setToday(new Date());
  }, []);

  const result = useMemo(() => {
    if (
      current.trim() === "" ||
      target.trim() === "" ||
      perSession.trim() === "" ||
      sessionsPerWeek.trim() === ""
    ) {
      return { empty: true };
    }

    const cur = Number(current);
    const tar = Number(target);
    const pace = Number(perSession);
    const perWeek = Number(sessionsPerWeek);

    if ([cur, tar, pace, perWeek].some((n) => Number.isNaN(n))) {
      return { error: "Please enter numbers only in all four boxes." };
    }
    if (cur < 0 || cur > 100) {
      return { error: "Your current completion must be between 0% and 100%." };
    }
    if (tar < 0 || tar > 100) {
      return { error: "Your target must be between 0% and 100%." };
    }
    if (tar <= cur) {
      return {
        error:
          "Your target needs to be higher than your current percentage. If you have already reached it, set a new target.",
      };
    }
    if (pace <= 0) {
      return {
        error:
          "Enter how much percentage you usually gain in one session — it needs to be above zero, even if it is only 0.5.",
      };
    }
    if (pace > 100) {
      return {
        error: "You cannot gain more than 100% in one session. Check that number and try again.",
      };
    }
    if (perWeek <= 0) {
      return { error: "Sessions per week needs to be above zero." };
    }
    if (perWeek > 50) {
      return {
        error:
          "That is more than 50 sessions a week. Enter how many separate sittings you realistically play each week.",
      };
    }

    const remaining = tar - cur;
    const sessionsRemaining = Math.ceil(remaining / pace);
    const weeksRemaining = Math.ceil(sessionsRemaining / perWeek);
    let finishDate = null;
    if (today) {
      const daysNeeded = Math.ceil((sessionsRemaining / perWeek) * 7);
      finishDate = new Date(today);
      finishDate.setDate(finishDate.getDate() + daysNeeded);
    }

    return {
      current: cur,
      target: tar,
      remaining,
      sessionsRemaining,
      weeksRemaining,
      finishDate,
    };
  }, [current, target, perSession, sessionsPerWeek, today]);

  const barPercent =
    result.current !== undefined
      ? Math.min(100, Math.max(0, result.current))
      : 0;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="pace-current">Current completion (%)</label>
          <input
            id="pace-current"
            type="number"
            min="0"
            max="100"
            step="0.5"
            inputMode="decimal"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="pace-target">Target completion (%)</label>
          <input
            id="pace-target"
            type="number"
            min="0"
            max="100"
            step="0.5"
            inputMode="decimal"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="pace-per-session">
            Percentage gained per session (%)
          </label>
          <input
            id="pace-per-session"
            type="number"
            min="0"
            max="100"
            step="0.5"
            inputMode="decimal"
            value={perSession}
            onChange={(e) => setPerSession(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="pace-per-week">Sessions per week</label>
          <input
            id="pace-per-week"
            type="number"
            min="0"
            step="1"
            inputMode="decimal"
            value={sessionsPerWeek}
            onChange={(e) => setSessionsPerWeek(e.target.value)}
          />
        </div>
      </div>

      <div aria-live="polite">
        {result.sessionsRemaining && (
          <>
            <div className="stat-row">
              <div className="stat">
                <strong>{result.current}%</strong>
                <span>Where you are now</span>
              </div>
              <div className="stat">
                <strong>{result.target}%</strong>
                <span>Your target</span>
              </div>
              <div className="stat">
                <strong>{result.sessionsRemaining}</strong>
                <span>Sessions remaining</span>
              </div>
              <div className="stat">
                <strong>{result.weeksRemaining}</strong>
                <span>
                  {result.weeksRemaining === 1 ? "Week" : "Weeks"} to go
                </span>
              </div>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={barPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Current completion ${result.current} percent, target ${result.target} percent`}
            >
              <div
                className="progress-fill"
                style={{ width: `${barPercent}%` }}
              />
            </div>
          </>
        )}

        <div className="result-box">
          {result.empty && (
            <p>
              Fill in all four boxes above. Check your current percentage in
              the game&apos;s own progress menu, then estimate honestly how
              much you usually gain in one sitting.
            </p>
          )}
          {result.error && <p>{result.error}</p>}
          {result.sessionsRemaining && (
            <>
              <p>
                You have <strong>{result.remaining}%</strong> still to gain.
                At your current pace that is about{" "}
                <strong>{result.sessionsRemaining} sessions</strong> over
                roughly{" "}
                <strong>
                  {result.weeksRemaining}{" "}
                  {result.weeksRemaining === 1 ? "week" : "weeks"}
                </strong>
                .
              </p>
              {result.finishDate ? (
                <p className="muted">
                  Keeping this pace from today, you would reach your target
                  around <strong>{formatDate(result.finishDate)}</strong>.
                  Some activities give progress faster than others, so update
                  the numbers as your real pace becomes clearer.
                </p>
              ) : (
                <p className="muted">
                  Working out your estimated finish date…
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
