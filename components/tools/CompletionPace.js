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

function formatPercent(value) {
  return new Intl.NumberFormat("en-GB", {
    maximumFractionDigits: 2,
  }).format(value);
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
    setCurrent("25");
    setTarget("100");
    setPerSession("2");
    setSessionsPerWeek("3");
    setCopyMessage("");
  }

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

    if ([cur, tar, pace, perWeek].some((n) => !Number.isFinite(n))) {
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
            placeholder="0–100"
            aria-invalid={Boolean(result.error)}
            aria-describedby={result.error ? "pace-result" : undefined}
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
            placeholder="0–100"
            aria-invalid={Boolean(result.error)}
            aria-describedby={result.error ? "pace-result" : undefined}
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
            placeholder="e.g. 2"
            aria-invalid={Boolean(result.error)}
            aria-describedby={result.error ? "pace-result" : undefined}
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
            max="50"
            step="1"
            inputMode="decimal"
            placeholder="e.g. 3"
            aria-invalid={Boolean(result.error)}
            aria-describedby={result.error ? "pace-result" : undefined}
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
                <strong>{formatPercent(result.current)}%</strong>
                <span>Where you are now</span>
              </div>
              <div className="stat">
                <strong>{formatPercent(result.target)}%</strong>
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

        <div className="result-box" id="pace-result">
          {result.empty && (
            <p>
              Fill in all four boxes above. Check your current percentage in
              the game&apos;s own progress menu, then estimate honestly how
              much you usually gain in one sitting.
            </p>
          )}
          {result.error && (
            <p className="field-error" role="alert">
              {result.error}
            </p>
          )}
          {result.sessionsRemaining && (
            <>
              <p>
                You have <strong>{formatPercent(result.remaining)}%</strong> still to gain.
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

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!result.sessionsRemaining}
          aria-label="Copy completion pace result"
          onClick={() =>
            copyResult(
              `Completion pace: ${formatPercent(result.current)}% now, ${formatPercent(result.target)}% target, ${formatPercent(result.remaining)}% to gain. About ${result.sessionsRemaining} sessions over roughly ${result.weeksRemaining} ${result.weeksRemaining === 1 ? "week" : "weeks"}${result.finishDate ? `, finishing around ${formatDate(result.finishDate)}` : ""}.`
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
