"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-field-of-view";
const DEFAULTS = { width: "60", distance: "80", unit: "cm", aspect: "16:9" };

function fmt(n, digits = 0) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function FieldOfView() {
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
          if (!["16:9", "21:9", "4:3"].includes(next.aspect)) {
            next.aspect = "16:9";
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
    const { width, distance, unit, aspect } = values;
    if (width.trim() === "" || distance.trim() === "") {
      return { empty: true };
    }
    const widthIn = Number(width);
    const distanceIn = Number(distance);
    if (![widthIn, distanceIn].every(Number.isFinite)) {
      return {
        error: "Please enter numbers only for screen width and viewing distance.",
      };
    }
    const toCm = (n) => (unit === "in" ? n * 2.54 : n);
    const widthCm = toCm(widthIn);
    const distanceCm = toCm(distanceIn);
    if (widthCm < 10 || widthCm > 400) {
      return {
        error:
          "Screen width is the lit picture from edge to edge, not the diagonal on the box — measure across the front, or work it out from the diagonal. Enter a width from 10 to 400 cm.",
      };
    }
    if (distanceCm < 20 || distanceCm > 1000) {
      return {
        error:
          "Viewing distance is from your eyes to the screen where you actually sit. Enter a distance from 20 cm to 10 m.",
      };
    }

    const ratios = { "16:9": 16 / 9, "21:9": 21 / 9, "4:3": 4 / 3 };
    const heightCm = widthCm / ratios[aspect];
    const toDeg = (rad) => (rad * 180) / Math.PI;
    const hFov = toDeg(2 * Math.atan(widthCm / 2 / distanceCm));
    const vFov = toDeg(2 * Math.atan(heightCm / 2 / distanceCm));

    let verdict;
    if (hFov < 25) {
      verdict =
        "That is a narrow slice of your vision — the picture will feel small and distant, and fine detail will be hard work. Sitting closer or using a bigger screen would help more than any setting.";
    } else if (hFov < 30) {
      verdict =
        "That sits just below the usual reference range. Perfectly comfortable for most people, if a little less immersive than it could be — edging closer is an easy experiment.";
    } else if (hFov <= 40) {
      verdict =
        "That lands inside the commonly quoted 30–40° reference range, where the screen fills a good chunk of your view without forcing your eyes to roam. A solid place to be.";
    } else if (hFov <= 50) {
      verdict =
        "That is wider than the usual reference range — immersive, certainly, and plenty of people love it, but watch for eye strain or queasiness in fast camera movement. Moving back a little calms both.";
    } else {
      verdict =
        "That is very wide — the edges of the screen sit well into your peripheral vision. It can feel spectacular for a few minutes and tiring for an evening, so give yourself room to lean back.";
    }

    return { hFov, vFov, aspect, verdict };
  }, [values]);

  const hasResult = result.hFov !== undefined;
  const numberProps = {
    type: "number",
    min: "0",
    step: "1",
    inputMode: "decimal",
    "aria-invalid": Boolean(result.error),
    "aria-describedby": result.error ? "fov-result" : undefined,
  };

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="fov-width">Screen width (edge to edge)</label>
          <input id="fov-width" {...numberProps} placeholder={values.unit === "in" ? "e.g. 24" : "e.g. 60"} value={values.width} onChange={set("width")} />
        </div>
        <div className="field">
          <label htmlFor="fov-distance">Viewing distance (eyes to screen)</label>
          <input id="fov-distance" {...numberProps} placeholder={values.unit === "in" ? "e.g. 32" : "e.g. 80"} value={values.distance} onChange={set("distance")} />
        </div>
        <div className="field">
          <label htmlFor="fov-unit">Unit for both measurements</label>
          <select id="fov-unit" value={values.unit} onChange={set("unit")}>
            <option value="cm">Centimetres</option>
            <option value="in">Inches</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="fov-aspect">Screen shape</label>
          <select id="fov-aspect" value={values.aspect} onChange={set("aspect")}>
            <option value="16:9">16:9 (standard widescreen)</option>
            <option value="21:9">21:9 (ultrawide)</option>
            <option value="4:3">4:3 (older / squarer)</option>
          </select>
        </div>
      </div>

      <div className="result-box" id="fov-result" aria-live="polite">
        {result.empty && (
          <p>
            Measure the lit width of your screen and how far your eyes sit
            from it, in the same unit. Your numbers are saved in your own
            browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              Your screen fills about{" "}
              <strong>{fmt(result.hFov, 1)}° horizontally</strong> and{" "}
              <strong>{fmt(result.vFov, 1)}° vertically</strong> of your
              field of view, assuming a {result.aspect} picture.
            </p>
            <p className="muted">
              {result.verdict} Treat that 30–40° band as general guidance,
              not a rule — plenty of comfortable setups sit outside it, and
              your own eyes get the final vote. This is also your physical
              viewing angle, which is a different thing from the field of
              view slider inside a game, even though the two share a name.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy field of view result"
          onClick={() =>
            copyResult(
              `Field of view: about ${fmt(result.hFov, 1)} degrees horizontal and ${fmt(result.vFov, 1)} degrees vertical for a ${result.aspect} screen at my viewing distance.`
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
