"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-safe-listening";
const DEFAULTS = { level: "80", hours: "2", days: "5" };

const PRESETS = [
  { label: "Quiet room, low volume — about 65 dB (estimate)", value: "65" },
  { label: "Easy conversation level — about 70 dB (estimate)", value: "70" },
  { label: "Busy street through headphones — about 75 dB (estimate)", value: "75" },
  { label: "Loud, have to raise your voice — about 80 dB (estimate)", value: "80" },
  { label: "Very loud, shouting to be heard — about 85 dB (estimate)", value: "85" },
  { label: "Near maximum on many devices — about 90 dB (estimate)", value: "90" },
];

function fmt(n, digits = 0) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function SafeListening() {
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
          if (!PRESETS.some((preset) => preset.value === next.level)) {
            next.level = "80";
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
      // Storage may be unavailable; the calculator still works.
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
    const { level, hours, days } = values;
    if (hours.trim() === "" || days.trim() === "") {
      return { empty: true };
    }
    const levelDb = Number(level);
    const hoursPerDay = Number(hours);
    const daysPerWeek = Number(days);
    if (![levelDb, hoursPerDay, daysPerWeek].every(Number.isFinite)) {
      return { error: "Please enter numbers only for hours per day and days per week, and pick the closest listening level." };
    }
    if (levelDb < 55 || levelDb > 100) {
      return { error: "Pick one of the estimated listening levels from the list — they're rough guides, not measurements." };
    }
    if (hoursPerDay <= 0 || hoursPerDay > 16) {
      return { error: "Hours per day should be your typical headphone time, somewhere between a fraction of an hour and 16. Be honest — future you is the one listening." };
    }
    if (daysPerWeek < 1 || daysPerWeek > 7) {
      return { error: "Days per week runs from 1 to 7. If you listen most days, say so; the weekly total is the point." };
    }

    const weeklyHours = hoursPerDay * daysPerWeek;
    // Cautious reference framing used in widely cited listening guidance:
    // about 40 hours a week at 80 dB as a reference dose, with the dose
    // roughly doubling for every extra 3 dB. This is a relative yardstick
    // for general information only — not a safety guarantee for anyone.
    const referenceHours = 40 * Math.pow(2, (80 - levelDb) / 3);
    const dosePercent = (weeklyHours / referenceHours) * 100;

    let verdict;
    if (dosePercent < 50) {
      verdict =
        "That sits comfortably under the cautious reference. Keep doing what you're doing, take regular quiet breaks anyway, and resist creeping the volume up as the session goes on — that slow creep catches everyone.";
    } else if (dosePercent < 100) {
      verdict =
        "That's under the cautious reference, but not by a huge margin. A small volume drop buys you a lot of headroom here, because every 3 dB down roughly halves the dose. Short quiet breaks each hour help too.";
    } else if (dosePercent < 200) {
      verdict =
        "That's over the cautious reference. The kindest fix is simply turning it down a few notches — even 3 dB less roughly halves the dose — and building in proper quiet breaks. If the game sounds thin at lower volume, better-fitting ear tips or noise cancelling often help more than raw loudness.";
    } else {
      verdict =
        "That's well over the cautious reference — several times it. Please turn it down substantially and take regular breaks in quiet. Louder is not clearer for long; ears tire, detail blurs, and you end up chasing the volume upwards.";
    }

    return { levelDb, weeklyHours, referenceHours, dosePercent, verdict };
  }, [values]);

  const hasResult = result.dosePercent !== undefined;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="sl-level">Estimated listening level</label>
          <select id="sl-level" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "sl-result" : undefined} value={values.level} onChange={set("level")}>
            {PRESETS.map((preset) => (
              <option key={preset.value} value={preset.value}>
                {preset.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="sl-hours">Hours per day with headphones on</label>
          <input id="sl-hours" type="number" min="0" max="16" step="0.5" inputMode="decimal" placeholder="e.g. 2" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "sl-result" : undefined} value={values.hours} onChange={set("hours")} />
        </div>
        <div className="field">
          <label htmlFor="sl-days">Days per week</label>
          <input id="sl-days" type="number" min="1" max="7" step="1" inputMode="decimal" placeholder="e.g. 5" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "sl-result" : undefined} value={values.days} onChange={set("days")} />
        </div>
      </div>

      <div className="result-box" id="sl-result" aria-live="polite">
        {result.empty && (
          <p>
            Pick the level that sounds closest — these are estimates, since
            a volume percentage isn't a decibel reading — then add your
            typical hours and days. Your numbers are saved in your own
            browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              At an estimated {fmt(result.levelDb)} dB for about{" "}
              {fmt(result.weeklyHours, 1)} hours a week, you're at roughly{" "}
              <strong>{fmt(result.dosePercent)}% of a cautious reference</strong>{" "}
              (about {fmt(result.referenceHours, 1)} hours a week at that
              level, using the common yardstick where dose roughly doubles
              every +3 dB).
            </p>
            <p className="muted">
              {result.verdict} Aim for a 5–10 minute quiet break each hour,
              and if someone next to you can hear your headphones clearly,
              it's probably louder than you think.
            </p>
            <p className="muted">
              <strong>Important:</strong> this is general information only,
              not medical advice, and it can't tell you whether your hearing
              is safe — the level is an estimate and ears differ. If you get
              ringing, muffled hearing or pain after listening, turn it down
              and talk to a doctor or audiologist rather than trusting any
              calculator, including this one.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy safe listening result"
          onClick={() =>
            copyResult(
              `Safe listening estimate: about ${fmt(result.levelDb)} dB for ${fmt(result.weeklyHours, 1)} hours a week is roughly ${fmt(result.dosePercent)}% of a cautious reference. General information only, not medical advice — lower volume and regular breaks are the safest habit.`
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
