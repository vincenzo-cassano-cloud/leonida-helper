"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-viewing-distance";

function fmt(n, digits = 2) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function ViewingDistance() {
  const [size, setSize] = useState("55");
  const [distance, setDistance] = useState("2.2");
  const [unit, setUnit] = useState("m");
  const [loaded, setLoaded] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      if (saved) {
        if (typeof saved.size === "string") setSize(saved.size);
        if (typeof saved.distance === "string") setDistance(saved.distance);
        if (saved.unit === "m" || saved.unit === "ft") setUnit(saved.unit);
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
        JSON.stringify({ size, distance, unit })
      );
    } catch {
      // Storage may be unavailable; the calculator still works.
    }
  }, [loaded, size, distance, unit]);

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
    setSize("55");
    setDistance("2.2");
    setUnit("m");
    setCopyMessage("");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Resetting the visible values still works without storage.
    }
  }

  const result = useMemo(() => {
    if (size.trim() === "" || distance.trim() === "") {
      return { empty: true };
    }
    const diagIn = Number(size);
    const distInput = Number(distance);
    if (!Number.isFinite(diagIn) || !Number.isFinite(distInput)) {
      return { error: "Please enter numbers only." };
    }
    if (diagIn < 10 || diagIn > 120) {
      return {
        error:
          "Screen size is the diagonal in inches, as printed on the box — most gaming screens are between 24 and 85 inches. Enter a value from 10 to 120.",
      };
    }
    const distM = unit === "ft" ? distInput * 0.3048 : distInput;
    if (distM < 0.3 || distM > 15) {
      return {
        error:
          unit === "ft"
            ? "Seating distance looks off — enter roughly 1 to 50 feet, measured from the screen to where your eyes actually are."
            : "Seating distance looks off — enter roughly 0.3 to 15 metres, measured from the screen to where your eyes actually are.",
      };
    }

    // 16:9 screen geometry: width and height from the diagonal.
    const diagM = diagIn * 0.0254;
    const widthM = diagM * (16 / Math.sqrt(337));
    const heightM = diagM * (9 / Math.sqrt(337));

    // Distance at which the screen fills a given horizontal viewing angle.
    const distForAngle = (deg) =>
      widthM / 2 / Math.tan(((deg / 2) * Math.PI) / 180);
    const nearM = distForAngle(40); // closer end of the comfort range
    const farM = distForAngle(30); // farther end of the comfort range

    // The angle the screen fills from the entered distance.
    const angleDeg =
      2 * Math.atan(widthM / 2 / distM) * (180 / Math.PI);

    let verdict;
    if (distM < nearM) {
      verdict =
        "You are sitting closer than the usual comfort range — the picture fills a lot of your view, which feels cinematic but can tire eyes (and stomachs) on fast camera movement. Try moving back a little.";
    } else if (distM > farM) {
      verdict =
        "You are sitting further back than the usual comfort range — comfortable, but fine detail and small text will be harder to read. A bigger screen or a closer seat would help.";
    } else {
      verdict =
        "You are inside the usual comfort range — close enough to read fine detail, far enough that the picture does not overwhelm your view. Trust your own eyes from here.";
    }

    const toUnit = (m) => (unit === "ft" ? m / 0.3048 : m);
    return {
      widthCm: widthM * 100,
      heightCm: heightM * 100,
      near: toUnit(nearM),
      far: toUnit(farM),
      angleDeg,
      verdict,
      unitLabel: unit === "ft" ? "ft" : "m",
    };
  }, [size, distance, unit]);

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="vd-size">Screen size (diagonal, inches)</label>
          <input id="vd-size" type="number" min="10" max="120" step="1" inputMode="decimal" placeholder="e.g. 55" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "vd-result" : undefined} value={size} onChange={(e) => setSize(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="vd-distance">Seating distance</label>
          <input id="vd-distance" type="number" min="0" step="0.1" inputMode="decimal" placeholder={unit === "ft" ? "e.g. 7" : "e.g. 2.2"} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "vd-result" : undefined} value={distance} onChange={(e) => setDistance(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="vd-unit">Distance unit</label>
          <select id="vd-unit" value={unit} onChange={(e) => setUnit(e.target.value)}>
            <option value="m">Metres</option>
            <option value="ft">Feet</option>
          </select>
        </div>
      </div>

      <div className="result-box" id="vd-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter your screen size in inches (the diagonal, as printed on the
            box) and how far your eyes are from the screen. We assume a
            standard 16:9 screen and show the usual comfort range. Your
            numbers are saved in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">
            {result.error}
          </p>
        )}
        {result.angleDeg !== undefined && !result.error && (
          <>
            <p>
              A {fmt(Number(size), 0)}-inch 16:9 screen is about{" "}
              <strong>{fmt(result.widthCm, 0)} × {fmt(result.heightCm, 0)} cm</strong>.
              The usual comfort range is roughly{" "}
              <strong>
                {fmt(result.near)}–{fmt(result.far)} {result.unitLabel}
              </strong>{" "}
              from the screen, and from your seat it fills about{" "}
              <strong>{fmt(result.angleDeg, 0)}°</strong> of your horizontal
              view.
            </p>
            <p className="muted">
              {result.verdict} The 30–40° range is a widely used guideline,
              not a rule — some people happily sit closer, and anyone prone
              to motion sickness often prefers the farther end or beyond.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={result.angleDeg === undefined || Boolean(result.error)}
          aria-label="Copy viewing distance result"
          onClick={() =>
            copyResult(
              `Viewing distance: ${fmt(Number(size), 0)}-inch screen, comfort range about ${fmt(result.near)}-${fmt(result.far)} ${result.unitLabel}, current viewing angle about ${fmt(result.angleDeg, 0)} degrees.`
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
