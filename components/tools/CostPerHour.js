"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-cost-per-hour";

function fmt(n, digits = 2) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function CostPerHour() {
  const [price, setPrice] = useState("79.99");
  const [played, setPlayed] = useState("20");
  const [expected, setExpected] = useState("80");
  const [resale, setResale] = useState("0");

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      if (saved) {
        if (typeof saved.price === "string") setPrice(saved.price);
        if (typeof saved.played === "string") setPlayed(saved.played);
        if (typeof saved.expected === "string") setExpected(saved.expected);
        if (typeof saved.resale === "string") setResale(saved.resale);
      }
    } catch {
      // Saved values are optional; ignore unreadable storage.
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ price, played, expected, resale })
      );
    } catch {
      // Storage may be unavailable; the calculator still works.
    }
  }, [price, played, expected, resale]);

  const result = useMemo(() => {
    const fields = [price, played, expected, resale];
    if (fields.some((value) => value.trim() === "")) {
      return { empty: true };
    }
    const [p, h, e, r] = fields.map(Number);
    if ([p, h, e, r].some(Number.isNaN)) {
      return { error: "Please enter numbers only." };
    }
    if (p <= 0 || p > 100000) {
      return {
        error:
          "Enter the price you actually paid, above zero — whatever currency you paid in is fine, the maths works the same.",
      };
    }
    if (h <= 0 || h > 10000) {
      return {
        error:
          "Hours played so far must be above zero. Not started yet? Enter 1 to see the starting point, then come back after a few sessions.",
      };
    }
    if (e < h || e > 10000) {
      return {
        error:
          "Expected total hours can't be less than the hours you've already played. Raise the total, or lower the hours played.",
      };
    }
    if (r < 0 || r > p) {
      return {
        error:
          "Resale or trade-in value can't be negative, and it can't be more than you paid. Enter 0 if you're keeping the game.",
      };
    }

    const netCost = p - r;
    return {
      soFar: netCost / h,
      projected: netCost / e,
      netCost,
      hoursLeft: e - h,
      // Hours needed for cost per hour to drop to 1 unit of currency.
      hoursToOne: Math.max(0, Math.ceil(netCost - h)),
    };
  }, [price, played, expected, resale]);

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="cph-price">Price you paid (your currency)</label>
          <input id="cph-price" type="number" min="0" step="0.01" inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="cph-played">Hours played so far</label>
          <input id="cph-played" type="number" min="0" step="1" inputMode="decimal" value={played} onChange={(e) => setPlayed(e.target.value)} />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="cph-expected">Expected total hours</label>
          <input id="cph-expected" type="number" min="0" step="1" inputMode="decimal" value={expected} onChange={(e) => setExpected(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="cph-resale">Resale / trade-in value (0 if keeping)</label>
          <input id="cph-resale" type="number" min="0" step="0.01" inputMode="decimal" value={resale} onChange={(e) => setResale(e.target.value)} />
        </div>
      </div>

      <div className="result-box" aria-live="polite">
        {result.empty && (
          <p>
            Enter what you paid, how many hours you have played, how many
            hours you honestly expect in total, and any resale or trade-in
            value (0 if you are keeping it). Your numbers are saved in your
            own browser only.
          </p>
        )}
        {result.error && <p>{result.error}</p>}
        {result.soFar !== undefined && !result.error && (
          <>
            <p>
              So far this game has cost you about{" "}
              <strong>{fmt(result.soFar)} per hour</strong>. If you reach
              your expected total, that drops to{" "}
              <strong>{fmt(result.projected)} per hour</strong> — with{" "}
              <strong>{fmt(result.hoursLeft, 0)} hours</strong> still to go
              and a net cost of <strong>{fmt(result.netCost)}</strong> after
              resale.
            </p>
            <p className="muted">
              {result.hoursToOne > 0
                ? `Play about ${fmt(result.hoursToOne, 0)} more hours and you are under 1.00 per hour — cheaper than almost any other night out. `
                : "You are already under 1.00 per hour, which beats almost any other form of entertainment. "}
              Cost per hour is a useful lens, not a verdict: a short game you
              loved can be worth more than a long one you endured. Use your
              own currency units — no conversion is applied.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
