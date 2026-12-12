"use client";

import { useMemo, useState } from "react";

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(Math.round(value));
}

export default function MoneyPlanner() {
  const [current, setCurrent] = useState("5000");
  const [target, setTarget] = useState("100000");
  const [perSession, setPerSession] = useState("8000");
  const [hoursPerSession, setHoursPerSession] = useState("2");

  const result = useMemo(() => {
    const cur = Number(current);
    const tar = Number(target);
    const per = Number(perSession);
    const hours = Number(hoursPerSession);
    if ([cur, tar, per, hours].some((n) => Number.isNaN(n) || n < 0)) {
      return { error: "Enter valid numbers. Negative numbers are not accepted." };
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
    const totalHours = sessions * (hours > 0 ? hours : 0);
    const perHour = hours > 0 ? per / hours : 0;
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
            inputMode="numeric"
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
            inputMode="numeric"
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
            inputMode="numeric"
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
            step="0.5"
            inputMode="decimal"
            value={hoursPerSession}
            onChange={(e) => setHoursPerSession(e.target.value)}
          />
        </div>
      </div>

      <div className="result-box" aria-live="polite">
        {result.error && <p>{result.error}</p>}
        {result.done && <p>{result.text}</p>}
        {result.sessions && (
          <>
            <p>
              You still need <strong>{formatNumber(result.remaining)}</strong>{" "}
              more.
            </p>
            <p>
              At this pace, about <strong>{result.sessions} sessions</strong>
              {result.totalHours > 0 && (
                <>
                  {" "}
                  that is about <strong>{formatNumber(result.totalHours)} hours</strong>
                </>
              )}{" "}
              will be needed.
            </p>
            {result.perHour > 0 && (
              <p className="muted">
                Your earnings are about {formatNumber(result.perHour)} per
                hour. This is an estimate; real earnings vary every
                session.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
