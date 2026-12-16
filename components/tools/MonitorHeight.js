"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-monitor-height";
const DEFAULTS = { eye: "120", desk: "74", size: "27", unit: "cm" };

function fmt(n, digits = 0) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function MonitorHeight() {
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
          if (next.unit !== "cm" && next.unit !== "in") next.unit = "cm";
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
    const { eye, desk, size, unit } = values;
    if (eye.trim() === "" || desk.trim() === "" || size.trim() === "") {
      return { empty: true };
    }
    const eyeIn = Number(eye);
    const deskIn = Number(desk);
    const sizeIn = Number(size);
    if (![eyeIn, deskIn, sizeIn].every(Number.isFinite)) {
      return { error: "Please enter numbers only for eye height, desk height and screen size." };
    }
    const toCm = (n) => (unit === "in" ? n * 2.54 : n);
    const eyeCm = toCm(eyeIn);
    const deskCm = toCm(deskIn);
    if (eyeCm < 70 || eyeCm > 180) {
      return { error: "Seated eye height is measured from the floor to your eyes while sitting as you play — for most adults that lands between 100 and 140 cm. Check the measurement and try again." };
    }
    if (deskCm < 40 || deskCm > 140) {
      return { error: "Desk height is measured from the floor to the desktop — most desks are between 65 and 80 cm. Check the measurement and try again." };
    }
    if (deskCm >= eyeCm) {
      return { error: "Your desk height is at or above your seated eye height, which cannot be right for a normal setup. Re-measure both from the floor." };
    }
    if (sizeIn < 15 || sizeIn > 85) {
      return { error: "Screen size is the diagonal in inches, as printed on the box — enter a value from 15 to 85." };
    }

    // 16:9 screen height from the diagonal.
    const screenHeightCm = sizeIn * 2.54 * (9 / Math.sqrt(337));
    // Comfort guidance: screen centre slightly below eye level,
    // top of the screen at or just below eye height.
    const centreCm = eyeCm - 5;
    const topCm = centreCm + screenHeightCm / 2;
    const bottomCm = centreCm - screenHeightCm / 2;
    const standAboveDeskCm = bottomCm - deskCm;
    const fromUnit = (cm) => (unit === "in" ? cm / 2.54 : cm);

    let verdict;
    if (standAboveDeskCm < 0) {
      verdict =
        "That puts the bottom edge below your desktop, so this screen is too tall for the desk at eye level — raise your chair (with feet supported), lower the desk if it adjusts, or accept the centre sitting a little higher and tilt the screen down slightly.";
    } else if (standAboveDeskCm < 5) {
      verdict =
        "The screen can sit almost flat on the desk — a low stand or a stack of books is plenty. Check the bottom edge does not block your keyboard or controller space.";
    } else {
      verdict =
        "You need the screen raised by roughly that amount above the desktop — a monitor arm, a riser shelf, or a sturdy stack of books all do the job. Wobble is the enemy, so pick something that does not rock when the desk is bumped.";
    }

    return {
      centre: fromUnit(centreCm),
      top: fromUnit(topCm),
      bottom: fromUnit(bottomCm),
      stand: fromUnit(standAboveDeskCm),
      screenHeight: fromUnit(screenHeightCm),
      unitLabel: unit === "in" ? "in" : "cm",
      verdict,
    };
  }, [values]);

  const hasResult = result.centre !== undefined;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="mh-eye">Seated eye height from floor</label>
          <input id="mh-eye" type="number" min="0" step="1" inputMode="decimal" placeholder={values.unit === "in" ? "e.g. 47" : "e.g. 120"} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "mh-result" : undefined} value={values.eye} onChange={set("eye")} />
        </div>
        <div className="field">
          <label htmlFor="mh-desk">Desk height from floor</label>
          <input id="mh-desk" type="number" min="0" step="1" inputMode="decimal" placeholder={values.unit === "in" ? "e.g. 29" : "e.g. 74"} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "mh-result" : undefined} value={values.desk} onChange={set("desk")} />
        </div>
        <div className="field">
          <label htmlFor="mh-size">Screen size (diagonal, inches)</label>
          <input id="mh-size" type="number" min="15" max="85" step="1" inputMode="decimal" placeholder="e.g. 27" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "mh-result" : undefined} value={values.size} onChange={set("size")} />
        </div>
        <div className="field">
          <label htmlFor="mh-unit">Height unit</label>
          <select id="mh-unit" value={values.unit} onChange={set("unit")}>
            <option value="cm">Centimetres</option>
            <option value="in">Inches</option>
          </select>
        </div>
      </div>

      <div className="result-box" id="mh-result" aria-live="polite">
        {result.empty && (
          <p>
            Sit as you normally play and measure from the floor to your
            eyes, then from the floor to the desktop. Add the screen size
            from the box. Your numbers are saved in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              Aim for the centre of the screen about{" "}
              <strong>{fmt(result.centre)} {result.unitLabel}</strong> above
              the floor — a little below eye level, with the top edge near{" "}
              <strong>{fmt(result.top)} {result.unitLabel}</strong> and the
              bottom edge near{" "}
              <strong>{fmt(result.bottom)} {result.unitLabel}</strong>. That
              means raising the screen roughly{" "}
              <strong>{fmt(Math.max(result.stand, 0))} {result.unitLabel}</strong>{" "}
              above the desktop (the panel itself is about{" "}
              {fmt(result.screenHeight)} {result.unitLabel} tall, assuming
              16:9).
            </p>
            <p className="muted">
              {result.verdict} Tilt the screen back slightly so it faces
              your eyes rather than your chin, and keep the distance
              comfortable too — height and distance work as a pair.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy monitor height result"
          onClick={() =>
            copyResult(
              `Monitor height: centre about ${fmt(result.centre)} ${result.unitLabel} above the floor, top edge about ${fmt(result.top)} ${result.unitLabel}, raised about ${fmt(Math.max(result.stand, 0))} ${result.unitLabel} above the desk.`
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
