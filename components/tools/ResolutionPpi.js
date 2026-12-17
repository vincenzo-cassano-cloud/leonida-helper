"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-resolution-ppi";
const DEFAULTS = {
  diagA: "27",
  widthA: "2560",
  heightA: "1440",
  diagB: "",
  widthB: "",
  heightB: "",
};

function fmt(n, digits = 0) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function screenStats(diag, width, height) {
  const diagonalPx = Math.sqrt(width * width + height * height);
  const ppi = diagonalPx / diag;
  return {
    ppi,
    pitchMm: 25.4 / ppi,
    megapixels: (width * height) / 1000000,
  };
}

export default function ResolutionPpi() {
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
    const { diagA, widthA, heightA, diagB, widthB, heightB } = values;
    if (diagA.trim() === "" || widthA.trim() === "" || heightA.trim() === "") {
      return { empty: true };
    }
    const bFilled = [diagB, widthB, heightB].filter(
      (v) => v.trim() !== ""
    ).length;
    if (bFilled > 0 && bFilled < 3) {
      return { error: "Screen B is half filled in. Add its diagonal, width and height to compare, or clear all three boxes to look at screen A on its own." };
    }
    const a = { diag: Number(diagA), width: Number(widthA), height: Number(heightA) };
    const b =
      bFilled === 3
        ? { diag: Number(diagB), width: Number(widthB), height: Number(heightB) }
        : null;
    const all = b ? [a, b] : [a];
    if (!all.every((s) => [s.diag, s.width, s.height].every(Number.isFinite))) {
      return { error: "Please enter numbers only — diagonal in inches, width and height in pixels." };
    }
    for (const [index, s] of all.entries()) {
      const name = index === 0 ? "Screen A" : "Screen B";
      if (s.diag < 5 || s.diag > 120) {
        return { error: `${name}: the diagonal is the corner-to-corner size in inches, as printed on the box. Enter a value from 5 to 120.` };
      }
      if (s.width < 100 || s.width > 20000 || s.height < 100 || s.height > 20000) {
        return { error: `${name}: width and height are pixel counts, like 2,560 by 1,440. Enter values from 100 to 20,000.` };
      }
    }

    const statsA = screenStats(a.diag, a.width, a.height);
    const statsB = b ? screenStats(b.diag, b.width, b.height) : null;

    let verdict = null;
    if (statsB) {
      const diff =
        Math.abs(statsA.ppi - statsB.ppi) /
        Math.min(statsA.ppi, statsB.ppi) *
        100;
      if (diff < 2) {
        verdict =
          "For sharpness these two are effectively the same screen — under about 2% apart, nobody spots that at a desk. Choose on size, refresh rate, panel quality and price instead.";
      } else {
        const sharper = statsA.ppi > statsB.ppi ? "Screen A" : "Screen B";
        verdict = `${sharper} is the sharper of the two, packing about ${fmt(diff)}% more pixels into each inch. That shows up most in text and fine detail at close range; from a sofa, the gap shrinks fast because distance does half the smoothing for you.`;
      }
    }

    return { a: statsA, b: statsB, verdict };
  }, [values]);

  const hasResult = result.a !== undefined;

  const field = (id, label, key, placeholder) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="number" min="0" step="1" inputMode="decimal" placeholder={placeholder} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "ppi-result" : undefined} value={values[key]} onChange={set(key)} />
    </div>
  );

  return (
    <div className="tool-panel">
      <div className="field-row">
        {field("ppi-diag-a", "Screen A diagonal (inches)", "diagA", "e.g. 27")}
        {field("ppi-width-a", "Screen A width (pixels)", "widthA", "e.g. 2560")}
        {field("ppi-height-a", "Screen A height (pixels)", "heightA", "e.g. 1440")}
      </div>
      <div className="field-row">
        {field("ppi-diag-b", "Screen B diagonal (inches, optional)", "diagB", "e.g. 32")}
        {field("ppi-width-b", "Screen B width (pixels, optional)", "widthB", "e.g. 3840")}
        {field("ppi-height-b", "Screen B height (pixels, optional)", "heightB", "e.g. 2160")}
      </div>

      <div className="result-box" id="ppi-result" aria-live="polite">
        {result.empty && (
          <p>
            Fill in screen A — diagonal from the box, resolution from the
            spec sheet — and add screen B if you're choosing between two.
            Your numbers are saved in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              Screen A works out to{" "}
              <strong>{fmt(result.a.ppi)} PPI</strong>, with a pixel pitch
              of about <strong>{fmt(result.a.pitchMm, 3)} mm</strong> — the
              centre-to-centre spacing of its pixels — across{" "}
              {fmt(result.a.megapixels, 2)} megapixels.
              {result.b && (
                <>
                  {" "}Screen B comes to{" "}
                  <strong>{fmt(result.b.ppi)} PPI</strong> and a pitch of
                  about <strong>{fmt(result.b.pitchMm, 3)} mm</strong>{" "}
                  across {fmt(result.b.megapixels, 2)} megapixels.
                </>
              )}
            </p>
            <p className="muted">
              {result.verdict ||
                "As a rough feel for it: around 90–110 PPI looks crisp at a normal desk distance, and much beyond 140 PPI the extra sharpness mostly shows in text. Sit farther away and even a modest PPI looks clean, which is why big TVs get away with it."}
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy resolution and PPI result"
          onClick={() =>
            copyResult(
              `Screen A: ${fmt(result.a.ppi)} PPI, pixel pitch about ${fmt(result.a.pitchMm, 3)} mm.${result.b ? ` Screen B: ${fmt(result.b.ppi)} PPI, pixel pitch about ${fmt(result.b.pitchMm, 3)} mm.` : ""}`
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
