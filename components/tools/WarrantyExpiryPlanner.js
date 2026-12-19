"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-warranty-expiry-planner";
const DEFAULTS = { item: "Console", purchase: "", months: "24", reminder: "30" };

function fmtDate(d) {
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default function WarrantyExpiryPlanner() {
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
      // Storage may be unavailable; the planner still works.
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
    const { item, purchase, months, reminder } = values;
    if (purchase.trim() === "" || months.trim() === "") return { empty: true };
    const start = new Date(`${purchase}T00:00:00`);
    const term = Number(months);
    const remind = reminder.trim() === "" ? 30 : Number(reminder);
    if (Number.isNaN(start.getTime())) {
      return { error: "That purchase date doesn't look right — pick the date on your receipt." };
    }
    if (!Number.isInteger(term) || term < 1 || term > 120) {
      return { error: "Warranty length should be a whole number of months, from 1 to 120. Check the paperwork — 12 and 24 are the common ones." };
    }
    if (!Number.isInteger(remind) || remind < 0 || remind > 365) {
      return { error: "The reminder lead time should be a whole number of days from 0 to 365. Thirty days gives you time to act on a fault." };
    }
    const expiry = new Date(start);
    expiry.setMonth(expiry.getMonth() + term);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const daysLeft = Math.round((expiry - today) / 86400000);
    const reminderDate = new Date(expiry.getTime() - remind * 86400000);
    return {
      item: item.trim() || "Item",
      expiryText: fmtDate(expiry),
      reminderText: fmtDate(reminderDate),
      daysLeft,
      remind,
    };
  }, [values]);

  const hasResult = result.expiryText !== undefined;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="wep-item">Item name</label>
          <input id="wep-item" type="text" placeholder="e.g. Console" value={values.item} onChange={set("item")} />
        </div>
        <div className="field">
          <label htmlFor="wep-purchase">Purchase date</label>
          <input id="wep-purchase" type="date" value={values.purchase} onChange={set("purchase")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "wep-result" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="wep-months">Warranty length (months)</label>
          <input id="wep-months" type="number" min="1" max="120" step="1" inputMode="numeric" placeholder="e.g. 24" value={values.months} onChange={set("months")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "wep-result" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="wep-reminder">Remind me (days before)</label>
          <input id="wep-reminder" type="number" min="0" max="365" step="1" inputMode="numeric" placeholder="e.g. 30" value={values.reminder} onChange={set("reminder")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "wep-result" : undefined} />
        </div>
      </div>

      <div className="result-box" id="wep-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter the purchase date from your receipt and the warranty
            length from the paperwork. Your numbers are saved in your own
            browser only.
          </p>
        )}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && (
          <>
            <p>
              Your <strong>{result.item}</strong> warranty runs until{" "}
              <strong>{result.expiryText}</strong> —{" "}
              {result.daysLeft > 0 ? (
                <>that&apos;s <strong>{result.daysLeft.toLocaleString("en-GB")} days</strong> from today.</>
              ) : result.daysLeft === 0 ? (
                <strong>it expires today.</strong>
              ) : (
                <>it expired <strong>{Math.abs(result.daysLeft).toLocaleString("en-GB")} days ago</strong>.</>
              )}
            </p>
            <p className="muted">
              {result.daysLeft > 0
                ? `Put a reminder in your calendar for ${result.reminderText} (${result.remind} days before expiry) and photograph the receipt now, while you know where it is. A fault reported inside the term is their problem; a week after, it's yours.`
                : "Expired cover doesn't always mean no rights — consumer law in many places outlasts the manufacturer's warranty. Check your local guidance before paying for a repair."}
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy warranty expiry result"
          onClick={() =>
            copyResult(
              `${result.item} warranty expires ${result.expiryText} (${result.daysLeft} days from today). Reminder date: ${result.reminderText}.`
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
