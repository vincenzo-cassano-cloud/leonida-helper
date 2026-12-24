"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-trade-in-value-estimator";
const DEFAULTS = { item: "Console", price: "", months: "24", condition: "good", extras: "0" };

const CONDITION = {
  mint: { label: "Mint, boxed with everything", factor: 1 },
  good: { label: "Good, light signs of use", factor: 0.85 },
  worn: { label: "Worn, marks or missing bits", factor: 0.65 },
  faulty: { label: "Faulty or incomplete", factor: 0.35 },
};

function money(value) {
  return value.toLocaleString("en-GB", { maximumFractionDigits: 0 });
}

export default function TradeInEstimator() {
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
      // Storage may be unavailable; the estimator still works.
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
    const { item, price, months, condition, extras } = values;
    if (price.trim() === "" || months.trim() === "") return { empty: true };
    const paid = Number(price);
    const age = Number(months);
    const extraValue = extras.trim() === "" ? 0 : Number(extras);
    if (!Number.isFinite(paid) || paid <= 0 || paid > 100000) {
      return { error: "Enter the price you originally paid, as a number above zero — the figure on your receipt, not today's price." };
    }
    if (!Number.isInteger(age) || age < 0 || age > 240) {
      return { error: "Age should be a whole number of months from 0 to 240. Rough is fine — nearest six months is plenty." };
    }
    if (!Number.isFinite(extraValue) || extraValue < 0 || extraValue > 100000) {
      return { error: "Extras value should be zero or more — what the included games, controller or accessories cost you originally." };
    }
    const cond = CONDITION[condition] || CONDITION.good;
    // Gentle depreciation curve: value halves roughly every two years,
    // with a floor so old-but-working kit is never worth literally zero.
    const ageFactor = Math.max(0.08, Math.pow(0.5, age / 24));
    const base = (paid + extraValue * 0.6) * ageFactor * cond.factor;
    const tradeLow = base * 0.55;
    const tradeHigh = base * 0.75;
    const privateLow = base * 0.8;
    const privateHigh = base * 1.05;
    return {
      item: item.trim() || "Item",
      tradeLow, tradeHigh, privateLow, privateHigh,
      keptPercent: Math.round(ageFactor * cond.factor * 100),
    };
  }, [values]);

  const hasResult = result.tradeLow !== undefined;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="tie-item">Item name</label>
          <input id="tie-item" type="text" placeholder="e.g. Console" value={values.item} onChange={set("item")} />
        </div>
        <div className="field">
          <label htmlFor="tie-price">Price you paid</label>
          <input id="tie-price" type="number" min="1" step="any" inputMode="decimal" placeholder="e.g. 450" value={values.price} onChange={set("price")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "tie-result" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="tie-months">Age (months)</label>
          <input id="tie-months" type="number" min="0" max="240" step="1" inputMode="numeric" placeholder="e.g. 24" value={values.months} onChange={set("months")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "tie-result" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="tie-condition">Condition</label>
          <select id="tie-condition" value={values.condition} onChange={set("condition")}>
            {Object.entries(CONDITION).map(([value, entry]) => (
              <option key={value} value={value}>{entry.label}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="tie-extras">Extras included (original cost)</label>
          <input id="tie-extras" type="number" min="0" step="any" inputMode="decimal" placeholder="e.g. 60" value={values.extras} onChange={set("extras")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "tie-result" : undefined} />
        </div>
      </div>

      <div className="result-box" id="tie-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter what you paid and how old the item is. You will get a
            rough trade-in range and a private-sale range to compare
            against real offers. Your numbers stay in your own browser.
          </p>
        )}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && (
          <>
            <p>
              Your <strong>{result.item}</strong> might fetch roughly{" "}
              <strong>{money(result.tradeLow)}–{money(result.tradeHigh)}</strong>{" "}
              as a shop trade-in, or{" "}
              <strong>{money(result.privateLow)}–{money(result.privateHigh)}</strong>{" "}
              sold privately — in whatever currency you entered.
            </p>
            <p className="muted">
              That is an estimate from age and condition (about{" "}
              {result.keptPercent}% of original value retained), not a
              quote. Shops price for their margin and resale risk, so
              trade-in sits below private sale; the gap is what you pay
              for convenience. Always compare at least two real offers,
              and wipe your account and saves before the item leaves.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy trade-in estimate"
          onClick={() =>
            copyResult(
              `${result.item}: estimated trade-in ${money(result.tradeLow)}-${money(result.tradeHigh)}, private sale ${money(result.privateLow)}-${money(result.privateHigh)} (estimate only, not a quote).`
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
