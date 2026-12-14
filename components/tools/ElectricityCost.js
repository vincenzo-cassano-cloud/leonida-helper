"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-electricity-cost";

function fmt(n, digits = 2) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function ElectricityCost() {
  const [watts, setWatts] = useState("200");
  const [hours, setHours] = useState("2");
  const [sessions, setSessions] = useState("5");
  const [price, setPrice] = useState("0.30");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      if (saved) {
        if (typeof saved.watts === "string") setWatts(saved.watts);
        if (typeof saved.hours === "string") setHours(saved.hours);
        if (typeof saved.sessions === "string") setSessions(saved.sessions);
        if (typeof saved.price === "string") setPrice(saved.price);
      }
    } catch {
      // Saved values are optional; ignore unreadable storage.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    // Do not overwrite saved values with defaults before restore has run.
    if (!loaded) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ watts, hours, sessions, price })
      );
    } catch {
      // Storage may be unavailable; the calculator still works.
    }
  }, [loaded, watts, hours, sessions, price]);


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
    setWatts("200");
    setHours("2");
    setSessions("5");
    setPrice("0.30");
    setCopyMessage("");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Resetting the visible values still works without storage.
    }
  }

  const result = useMemo(() => {
    const fields = [watts, hours, sessions, price];
    if (fields.some((value) => value.trim() === "")) {
      return { empty: true };
    }
    const [w, h, s, p] = fields.map(Number);
    if ([w, h, s, p].some((n) => !Number.isFinite(n))) {
      return { error: "Please enter numbers only." };
    }
    if (w <= 0 || w > 2000) {
      return {
        error:
          "Enter a realistic power draw in watts, above zero. A console plus TV together usually sit well under 1,000 W — check the labels or a plug-in meter if you are unsure.",
      };
    }
    if (h <= 0 || h > 24) {
      return { error: "Hours per session must be above zero and no more than 24." };
    }
    if (s <= 0 || s > 7) {
      return {
        error:
          "Sessions per week must be above zero and no more than 7. Playing twice a day? Count the total hours in the session length instead.",
      };
    }
    if (p < 0 || p > 10) {
      return {
        error:
          "Enter your price per kilowatt-hour (kWh) from your electricity bill — for example 0.30. If your bill shows cents, divide by 100 first.",
      };
    }

    const kwhPerSession = (w / 1000) * h;
    const kwhPerWeek = kwhPerSession * s;
    const kwhPerMonth = kwhPerWeek * (52 / 12);
    const kwhPerYear = kwhPerWeek * 52;

    return {
      kwhPerSession,
      kwhPerWeek,
      kwhPerMonth,
      kwhPerYear,
      costPerSession: kwhPerSession * p,
      costPerWeek: kwhPerWeek * p,
      costPerMonth: kwhPerMonth * p,
      costPerYear: kwhPerYear * p,
      price: p,
    };
  }, [watts, hours, sessions, price]);

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="elec-watts">Power draw while playing (watts)</label>
          <input id="elec-watts" type="number" min="0" max="2000" step="1" inputMode="decimal" placeholder="e.g. 200" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "elec-result" : undefined} value={watts} onChange={(e) => setWatts(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="elec-hours">Hours per session</label>
          <input id="elec-hours" type="number" min="0" max="24" step="0.5" inputMode="decimal" placeholder="e.g. 2" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "elec-result" : undefined} value={hours} onChange={(e) => setHours(e.target.value)} />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="elec-sessions">Sessions per week</label>
          <input id="elec-sessions" type="number" min="0" max="7" step="1" inputMode="decimal" placeholder="e.g. 5" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "elec-result" : undefined} value={sessions} onChange={(e) => setSessions(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="elec-price">Price per kWh (your currency)</label>
          <input id="elec-price" type="number" min="0" max="10" step="0.01" inputMode="decimal" placeholder="e.g. 0.30" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "elec-result" : undefined} value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
      </div>

      <div className="result-box" id="elec-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter your setup&apos;s power draw in watts (console plus TV is a
            good figure to use), how long a typical session lasts, how many
            sessions you play each week, and the price per kilowatt-hour from
            your electricity bill. Your numbers are saved in your own browser
            only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">
            {result.error}
          </p>
        )}
        {result.kwhPerSession !== undefined && !result.error && (
          <>
            <p>
              One session uses about{" "}
              <strong>{fmt(result.kwhPerSession)} kWh</strong>, costing{" "}
              <strong>{fmt(result.costPerSession)}</strong> at your price.
              That works out to <strong>{fmt(result.costPerWeek)}</strong> a
              week, <strong>{fmt(result.costPerMonth)}</strong> a month, and{" "}
              <strong>{fmt(result.costPerYear)}</strong> over a full year (
              {fmt(result.kwhPerYear, 1)} kWh).
            </p>
            <p className="muted">
              This is an estimate. Real power draw rises and falls with what
              is on screen, and rest-mode downloads use far less than active
              play. For an exact figure, a plug-in energy meter measures your
              own setup directly. Costs use the currency units you entered —
              no conversion is applied.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={result.kwhPerSession === undefined || Boolean(result.error)}
          aria-label="Copy electricity cost result"
          onClick={() =>
            copyResult(
              `Electricity cost: ${fmt(result.kwhPerSession)} kWh per session costing ${fmt(result.costPerSession)}; ${fmt(result.costPerWeek)} a week, ${fmt(result.costPerMonth)} a month, ${fmt(result.costPerYear)} a year (${fmt(result.kwhPerYear, 1)} kWh). (Your own currency units.)`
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
