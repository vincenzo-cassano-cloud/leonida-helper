"use client";

import { useMemo, useState } from "react";

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(Math.round(value));
}

function formatHours(value) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 1,
  }).format(value);
}

export default function MoneyPlanner() {
  const [current, setCurrent] = useState("5000");
  const [target, setTarget] = useState("100000");
  const [perSession, setPerSession] = useState("8000");
  const [hoursPerSession, setHoursPerSession] = useState("2");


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
    setCurrent("5000");
    setTarget("100000");
    setPerSession("8000");
    setHoursPerSession("2");
    setCopyMessage("");
  }

  const result = useMemo(() => {
    if (
      [current, target, perSession, hoursPerSession].some(
        (value) => value.trim() === ""
      )
    ) {
      return { empty: true };
    }
    const cur = Number(current);
    const tar = Number(target);
    const per = Number(perSession);
    const hours = Number(hoursPerSession);
    if ([cur, tar, per, hours].some((n) => !Number.isFinite(n) || n < 0)) {
      return { error: "Enter valid numbers. Negative numbers are not accepted." };
    }
    if (cur > 1000000000000 || tar > 1000000000000 || per > 1000000000000) {
      return {
        error:
          "Those amounts are over one trillion. Enter amounts you actually expect to hold or earn in game.",
      };
    }
    if (hours <= 0 || hours > 24) {
      return {
        error:
          "Session length must be above zero and no more than 24 hours — try 0.5 for half an hour.",
      };
    }
    if (tar <= cur) {
      return {
        done: true,
        text: "Congratulations, your current money already meets or beats your target. Set a new target or put an emergency balance aside.",
      };
    }
    if (per <= 0) {
      return {
        error:
          "Enter earnings per session above zero, otherwise no estimate is possible.",
      };
    }
    const remaining = tar - cur;
    const sessions = Math.ceil(remaining / per);
    const totalHours = sessions * hours;
    const perHour = per / hours;
    return { remaining, sessions, totalHours, perHour };
  }, [current, target, perSession, hoursPerSession]);

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="money-current">Current money (in game)</label>
          <input
            id="money-current"
            type="number"
            min="0"
            max="1000000000000"
            step="1"
            inputMode="numeric"
            placeholder="e.g. 5000"
            aria-invalid={Boolean(result.error)}
            aria-describedby={result.error ? "money-result" : undefined}
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="money-target">Target money</label>
          <input
            id="money-target"
            type="number"
            min="0"
            max="1000000000000"
            step="1"
            inputMode="numeric"
            placeholder="e.g. 100000"
            aria-invalid={Boolean(result.error)}
            aria-describedby={result.error ? "money-result" : undefined}
            value={target}
            onChange={(e) => setTarget(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="money-per-session">
            Approximate earnings per session
          </label>
          <input
            id="money-per-session"
            type="number"
            min="0"
            max="1000000000000"
            step="1"
            inputMode="numeric"
            placeholder="e.g. 8000"
            aria-invalid={Boolean(result.error)}
            aria-describedby={result.error ? "money-result" : undefined}
            value={perSession}
            onChange={(e) => setPerSession(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="money-hours">How many hours is one session?</label>
          <input
            id="money-hours"
            type="number"
            min="0"
            max="24"
            step="0.5"
            inputMode="decimal"
            placeholder="e.g. 2"
            aria-invalid={Boolean(result.error)}
            aria-describedby={result.error ? "money-result" : undefined}
            value={hoursPerSession}
            onChange={(e) => setHoursPerSession(e.target.value)}
          />
        </div>
      </div>

      <div className="result-box" id="money-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter how much in-game money you have now, your target, roughly
            how much you earn in one session, and how long a session lasts.
            Your plan will appear here.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">
            {result.error}
          </p>
        )}
        {result.done && <p>{result.text}</p>}
        {result.sessions && (
          <>
            <p>
              You still need <strong>{formatNumber(result.remaining)}</strong>{" "}
              more.
            </p>
            <p>
              At this pace, about{" "}
              <strong>{formatNumber(result.sessions)} sessions</strong> — about{" "}
              <strong>{formatHours(result.totalHours)} hours</strong> of play —
              will be needed.
            </p>
            <p className="muted">
              Your earnings are about {formatNumber(result.perHour)} per hour.
              This is an estimate; real earnings vary every session.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!result.sessions && !result.done}
          aria-label="Copy money plan result"
          onClick={() =>
            copyResult(
              result.done
                ? result.text
                : `Money plan: ${formatNumber(result.remaining)} still needed. About ${formatNumber(result.sessions)} sessions (${formatHours(result.totalHours)} hours) at ${formatNumber(result.perHour)} per hour.`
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
