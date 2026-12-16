"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-sensitivity-converter";
const DEFAULTS = { dpi: "800", sens: "0.5", yaw: "", targetEdpi: "400", newDpi: "1600" };

function fmt(n, digits = 2) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function SensitivityConverter() {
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
    const { dpi, sens, yaw, targetEdpi, newDpi } = values;
    if (dpi.trim() === "" || sens.trim() === "") return { empty: true };
    const dpiN = Number(dpi);
    const sensN = Number(sens);
    if (!Number.isFinite(dpiN) || !Number.isFinite(sensN)) {
      return { error: "Please enter numbers only for DPI and sensitivity." };
    }
    if (dpiN < 100 || dpiN > 32000) {
      return { error: "Mouse DPI is usually between 100 and 32,000 — check the value in your mouse software and try again." };
    }
    if (sensN <= 0 || sensN > 100) {
      return { error: "In-game sensitivity should be above 0 and no more than 100. Enter the multiplier exactly as your game shows it." };
    }
    const edpi = dpiN * sensN;

    // cm/360 needs the game's yaw: degrees turned per mouse count
    // at sensitivity 1. That value belongs to each game, so we
    // never guess it — it is optional and only used if entered.
    let cm360 = null;
    let yawError = null;
    if (yaw.trim() !== "") {
      const yawN = Number(yaw);
      if (!Number.isFinite(yawN) || yawN <= 0 || yawN > 10) {
        yawError = "Yaw should be a small positive number of degrees per mouse count (for example 0.022 in some games — that is only an example, not a GTA value). Leave it blank if you do not know yours.";
      } else {
        const countsPer360 = 360 / (yawN * sensN);
        cm360 = (countsPer360 / dpiN) * 2.54;
      }
    }

    let requiredSens = null;
    let targetError = null;
    if (targetEdpi.trim() !== "" || newDpi.trim() !== "") {
      const targetN = Number(targetEdpi);
      const newDpiN = Number(newDpi);
      if (!Number.isFinite(targetN) || !Number.isFinite(newDpiN) || targetN <= 0 || newDpiN < 100 || newDpiN > 32000) {
        targetError = "For the target conversion, enter a target eDPI above 0 and a new DPI between 100 and 32,000.";
      } else {
        requiredSens = targetN / newDpiN;
      }
    }

    return { edpi, cm360, yawError, requiredSens, targetError };
  }, [values]);

  const hasResult = result.edpi !== undefined;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="sc-dpi">Mouse DPI</label>
          <input id="sc-dpi" type="number" min="100" max="32000" step="50" inputMode="decimal" placeholder="e.g. 800" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "sc-result" : undefined} value={values.dpi} onChange={set("dpi")} />
        </div>
        <div className="field">
          <label htmlFor="sc-sens">In-game sensitivity</label>
          <input id="sc-sens" type="number" min="0" step="0.01" inputMode="decimal" placeholder="e.g. 0.5" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "sc-result" : undefined} value={values.sens} onChange={set("sens")} />
        </div>
        <div className="field">
          <label htmlFor="sc-yaw">Yaw, degrees per count (optional)</label>
          <input id="sc-yaw" type="number" min="0" step="0.001" inputMode="decimal" placeholder="Only if you know it" aria-invalid={Boolean(result.yawError)} aria-describedby={result.yawError ? "sc-result" : undefined} value={values.yaw} onChange={set("yaw")} />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="sc-target">Target eDPI (optional)</label>
          <input id="sc-target" type="number" min="0" step="10" inputMode="decimal" placeholder="e.g. 400" aria-invalid={Boolean(result.targetError)} aria-describedby={result.targetError ? "sc-result" : undefined} value={values.targetEdpi} onChange={set("targetEdpi")} />
        </div>
        <div className="field">
          <label htmlFor="sc-new-dpi">New mouse DPI (optional)</label>
          <input id="sc-new-dpi" type="number" min="100" max="32000" step="50" inputMode="decimal" placeholder="e.g. 1600" aria-invalid={Boolean(result.targetError)} aria-describedby={result.targetError ? "sc-result" : undefined} value={values.newDpi} onChange={set("newDpi")} />
        </div>
      </div>

      <div className="result-box" id="sc-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter your mouse DPI and the sensitivity multiplier your game
            shows. eDPI is simply DPI × sensitivity, so it lets you compare
            setups honestly. Your numbers are saved in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              Your eDPI is <strong>{fmt(result.edpi, result.edpi % 1 === 0 ? 0 : 1)}</strong>{" "}
              ({fmt(Number(values.dpi), 0)} DPI × {values.sens} sensitivity).
              {result.cm360 !== null && (
                <>
                  {" "}With the yaw you entered, a full 360° turn takes about{" "}
                  <strong>{fmt(result.cm360, 1)} cm</strong> of mouse movement
                  (360 ÷ (yaw × sensitivity) counts, divided by DPI, × 2.54).
                </>
              )}
            </p>
            {result.cm360 === null && !result.yawError && (
              <p className="muted">
                cm/360 also needs your game&apos;s yaw — the degrees turned
                per mouse count at sensitivity 1. Every game sets its own,
                so we will not invent one. If you know yours, enter it above
                and the distance appears here.
              </p>
            )}
            {result.yawError && (
              <p className="field-error" role="alert">{result.yawError}</p>
            )}
            {result.requiredSens !== null && (
              <p>
                To keep <strong>{fmt(Number(values.targetEdpi), 0)} eDPI</strong>{" "}
                at {fmt(Number(values.newDpi), 0)} DPI, set in-game
                sensitivity to about <strong>{fmt(result.requiredSens, 3)}</strong>.
              </p>
            )}
            {result.targetError && (
              <p className="field-error" role="alert">{result.targetError}</p>
            )}
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy sensitivity converter result"
          onClick={() =>
            copyResult(
              `Sensitivity: ${values.dpi} DPI x ${values.sens} = ${fmt(result.edpi, 1)} eDPI${result.cm360 !== null ? `, about ${fmt(result.cm360, 1)} cm per 360 degrees` : ""}.`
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
