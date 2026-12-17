"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-screen-size-comparison";
const DEFAULTS = { current: "43", next: "55", unit: "in" };

function fmt(n, digits = 1) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

// 16:9 panel dimensions from the diagonal, in the same unit.
function panel(diagonal) {
  const width = diagonal * (16 / Math.sqrt(337));
  const height = diagonal * (9 / Math.sqrt(337));
  return { width, height, area: width * height };
}

export default function ScreenSizeComparison() {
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
          if (next.unit !== "in" && next.unit !== "cm") next.unit = "in";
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
    const { current, next, unit } = values;
    if (current.trim() === "" || next.trim() === "") {
      return { empty: true };
    }
    const currentIn = Number(current);
    const nextIn = Number(next);
    if (![currentIn, nextIn].every(Number.isFinite)) {
      return { error: "Please enter numbers only for both screen sizes." };
    }
    // Screen sizes are sold in inches; centimetre entries are converted
    // so the same sensible range applies either way.
    const toInches = (n) => (unit === "cm" ? n / 2.54 : n);
    const currentDiag = toInches(currentIn);
    const nextDiag = toInches(nextIn);
    if (currentDiag < 15 || currentDiag > 120 || nextDiag < 15 || nextDiag > 120) {
      return {
        error:
          "Screen size is the diagonal as printed on the box — enter a value from 15 to 120 inches (about 38 to 305 cm).",
      };
    }
    if (currentDiag === nextDiag) {
      return {
        error:
          "Both screens are the same size, so there is nothing to compare. Enter two different diagonals.",
      };
    }

    const fromInches = (n) => (unit === "cm" ? n * 2.54 : n);
    const a = panel(currentDiag);
    const b = panel(nextDiag);
    const areaChange = ((b.area - a.area) / a.area) * 100;
    const bigger = b.area > a.area;

    let verdict;
    if (Math.abs(areaChange) < 15) {
      verdict =
        "That is a modest step. Side by side you would notice it; a week later it will simply feel like your TV. Worth it if the old screen has other problems, harder to justify for size alone.";
    } else if (Math.abs(areaChange) < 45) {
      verdict =
        "That is a proper upgrade — the kind you feel in every wide shot, not just on the spec sheet. Check the new width against your stand or wall space before ordering.";
    } else {
      verdict =
        "That is a dramatic jump. Lovely if the room allows it, but measure the wall, the stand and your seating distance first — a screen this much bigger can outgrow a small room.";
    }
    if (!bigger) {
      verdict =
        "You are sizing down. That can be the right call for a smaller room or a desk, and the picture often looks sharper at the same resolution — just expect the first week to feel like something is missing.";
    }

    return {
      currentWidth: fromInches(a.width),
      currentHeight: fromInches(a.height),
      nextWidth: fromInches(b.width),
      nextHeight: fromInches(b.height),
      areaChange,
      bigger,
      unitLabel: unit === "cm" ? "cm" : "in",
      verdict,
    };
  }, [values]);

  const hasResult = result.currentWidth !== undefined;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="ssc-current">Current screen size (diagonal)</label>
          <input id="ssc-current" type="number" min="0" step="1" inputMode="decimal" placeholder={values.unit === "cm" ? "e.g. 109" : "e.g. 43"} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "ssc-result" : undefined} value={values.current} onChange={set("current")} />
        </div>
        <div className="field">
          <label htmlFor="ssc-next">New screen size (diagonal)</label>
          <input id="ssc-next" type="number" min="0" step="1" inputMode="decimal" placeholder={values.unit === "cm" ? "e.g. 140" : "e.g. 55"} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "ssc-result" : undefined} value={values.next} onChange={set("next")} />
        </div>
        <div className="field">
          <label htmlFor="ssc-unit">Size unit</label>
          <select id="ssc-unit" value={values.unit} onChange={set("unit")}>
            <option value="in">Inches</option>
            <option value="cm">Centimetres</option>
          </select>
        </div>
      </div>

      <div className="result-box" id="ssc-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter the diagonal of the screen you have and the one you are
            considering — the size printed on the box. We assume standard
            16:9 panels. Your numbers are saved in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              Your current screen is about{" "}
              <strong>{fmt(result.currentWidth)} × {fmt(result.currentHeight)} {result.unitLabel}</strong>.
              The new one would be about{" "}
              <strong>{fmt(result.nextWidth)} × {fmt(result.nextHeight)} {result.unitLabel}</strong> —
              roughly{" "}
              <strong>{fmt(Math.abs(result.areaChange), 0)}% {result.bigger ? "more" : "less"} picture area</strong>,
              even though the diagonal only moves by the step you entered.
              Area grows with the square of the diagonal, which is why
              upgrades feel bigger than the numbers suggest.
            </p>
            <p className="muted">{result.verdict}</p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy screen size comparison result"
          onClick={() =>
            copyResult(
              `Screen size comparison: ${fmt(result.currentWidth)} x ${fmt(result.currentHeight)} ${result.unitLabel} to ${fmt(result.nextWidth)} x ${fmt(result.nextHeight)} ${result.unitLabel} — about ${fmt(Math.abs(result.areaChange), 0)}% ${result.bigger ? "more" : "less"} picture area (16:9).`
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
