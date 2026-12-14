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
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ watts, hours, sessions, price })
      );
    } catch {
      // Storage may be unavailable; the calculator still works.
    }
  }, [watts, hours, sessions, price]);

  const result = useMemo(() => {
    const fields = [watts, hours, sessions, price];
    if (fields.some((value) => value.trim() === "")) {
      return { empty: true };
    }
    const [w, h, s, p] = fields.map(Number);
    if ([w, h, s, p].some(Number.isNaN)) {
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
          <input id="elec-watts" type="number" min="0" step="1" inputMode="decimal" value={watts} onChange={(e) => setWatts(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="elec-hours">Hours per session</label>
          <input id="elec-hours" type="number" min="0" step="0.5" inputMode="decimal" value={hours} onChange={(e) => setHours(e.target.value)} />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="elec-sessions">Sessions per week</label>
          <input id="elec-sessions" type="number" min="0" step="1" inputMode="decimal" value={sessions} onChange={(e) => setSessions(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="elec-price">Price per kWh (your currency)</label>
          <input id="elec-price" type="number" min="0" step="0.01" inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
      </div>

      <div className="result-box" aria-live="polite">
        {result.empty && (
          <p>
            Enter your setup&apos;s power draw in watts (console plus TV is a
            good figure to use), how long a typical session lasts, how many
            sessions you play each week, and the price per kilowatt-hour from
            your electricity bill. Your numbers are saved in your own browser
            only.
          </p>
        )}
        {result.error && <p>{result.error}</p>}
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
    </div>
  );
}
