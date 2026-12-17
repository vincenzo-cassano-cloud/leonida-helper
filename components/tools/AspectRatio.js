"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-aspect-ratio";
const DEFAULTS = { width: "1920", height: "1080", targetWidth: "1280" };

const COMMON = [
  { label: "16:9", value: 16 / 9 },
  { label: "21:9", value: 21 / 9 },
  { label: "4:3", value: 4 / 3 },
  { label: "1:1", value: 1 },
  { label: "9:16", value: 9 / 16 },
  { label: "3:2", value: 3 / 2 },
  { label: "32:9", value: 32 / 9 },
];

function fmt(n, digits = 0) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

// Best small whole-number ratio for a decimal, e.g. 1.777… -> 16:9.
// Used when the pixel counts are not whole numbers.
function approximateRatio(ratio) {
  let best = { p: Math.round(ratio), q: 1, error: Infinity };
  for (let q = 1; q <= 100; q += 1) {
    const p = Math.max(1, Math.round(ratio * q));
    const error = Math.abs(p / q - ratio);
    if (error < best.error) best = { p, q, error };
  }
  const divisor = gcd(best.p, best.q);
  return { p: best.p / divisor, q: best.q / divisor };
}

export default function AspectRatio() {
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
    const { width, height, targetWidth } = values;
    if (width.trim() === "" || height.trim() === "") {
      return { empty: true };
    }
    const w = Number(width);
    const h = Number(height);
    const target = targetWidth.trim() === "" ? null : Number(targetWidth);
    if (![w, h].every(Number.isFinite) || (target !== null && !Number.isFinite(target))) {
      return { error: "Please enter numbers only — width and height in pixels, and a target width if you want a scaled height." };
    }
    if (w < 1 || w > 65536 || h < 1 || h > 65536) {
      return { error: "Width and height look off. Enter pixel counts between 1 and 65,536 — a 4K frame, for reference, is 3,840 by 2,160." };
    }
    if (target !== null && (target < 1 || target > 65536)) {
      return { error: "The target width needs to be between 1 and 65,536 pixels, or left blank if you don't need a scaled size." };
    }

    const ratio = w / h;
    let simplified;
    let exact = true;
    if (Number.isInteger(w) && Number.isInteger(h)) {
      const divisor = gcd(w, h);
      simplified = { p: w / divisor, q: h / divisor };
    } else {
      simplified = approximateRatio(ratio);
      exact = false;
    }
    // Huge simplified terms (odd crops) read better as a decimal too.
    const nearest = COMMON.reduce((best, item) =>
      Math.abs(Math.log(ratio / item.value)) <
      Math.abs(Math.log(ratio / best.value))
        ? item
        : best
    );
    const nearestDiff =
      Math.abs(ratio - nearest.value) / nearest.value * 100;
    const megapixels = (w * h) / 1000000;
    const scaledHeight = target === null ? null : (target * h) / w;

    return {
      simplified,
      exact,
      ratio,
      nearest: nearest.label,
      nearestDiff,
      megapixels,
      target,
      scaledHeight,
    };
  }, [values]);

  const hasResult = result.ratio !== undefined;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="ar-width">Width (pixels)</label>
          <input id="ar-width" type="number" min="1" step="1" inputMode="decimal" placeholder="e.g. 1920" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "ar-result" : undefined} value={values.width} onChange={set("width")} />
        </div>
        <div className="field">
          <label htmlFor="ar-height">Height (pixels)</label>
          <input id="ar-height" type="number" min="1" step="1" inputMode="decimal" placeholder="e.g. 1080" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "ar-result" : undefined} value={values.height} onChange={set("height")} />
        </div>
        <div className="field">
          <label htmlFor="ar-target">Target width for scaling (optional)</label>
          <input id="ar-target" type="number" min="1" step="1" inputMode="decimal" placeholder="e.g. 1280" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "ar-result" : undefined} value={values.targetWidth} onChange={set("targetWidth")} />
        </div>
      </div>

      <div className="result-box" id="ar-result" aria-live="polite">
        {result.empty && (
          <p>
            Type a width and height in pixels — a screenshot, a clip, a
            thumbnail, anything with dimensions. Add a target width if you
            want the matching height for a resize. Your numbers are saved
            in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              That's{" "}
              <strong>
                {result.exact ? "" : "about "}
                {fmt(result.simplified.p)}:{fmt(result.simplified.q)}
              </strong>
              , or <strong>{fmt(result.ratio, 3)}:1</strong> as a decimal.
              The nearest common ratio is{" "}
              <strong>{result.nearest}</strong>
              {result.nearestDiff < 0.5
                ? " — close enough that it is effectively that shape."
                : `, though yours sits about ${fmt(result.nearestDiff, 1)}% away from it, so expect small bars or a slight crop on a ${result.nearest} screen.`}{" "}
              The frame holds about{" "}
              <strong>{fmt(result.megapixels, 2)} megapixels</strong>.
            </p>
            {result.scaledHeight !== null && (
              <p className="muted">
                Scaled to {fmt(result.target)} pixels wide, the matching
                height is{" "}
                <strong>{fmt(result.scaledHeight, 1)} pixels</strong> — round
                to {fmt(Math.round(result.scaledHeight))} for an editor that
                wants whole pixels. Keeping both numbers in the same ratio
                is what stops faces looking stretched.
              </p>
            )}
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy aspect ratio result"
          onClick={() =>
            copyResult(
              `Aspect ratio: ${result.exact ? "" : "about "}${fmt(result.simplified.p)}:${fmt(result.simplified.q)} (${fmt(result.ratio, 3)}:1), nearest common ${result.nearest}, ${fmt(result.megapixels, 2)} megapixels${result.scaledHeight !== null ? `, scaled height at ${fmt(result.target)}px wide is ${fmt(result.scaledHeight, 1)}px` : ""}.`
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
