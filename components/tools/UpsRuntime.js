"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-ups-runtime-calculator";
const DEFAULTS = { wattHours: "360", load: "180", efficiency: "85", reserve: "20" };

function formatHours(hours) {
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m} minutes`;
  if (m === 0) return `${h} hour${h === 1 ? "" : "s"}`;
  return `${h} hour${h === 1 ? "" : "s"} ${m} minutes`;
}

export default function UpsRuntime() {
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
    const { wattHours, load, efficiency, reserve } = values;
    if (wattHours.trim() === "" || load.trim() === "") return { empty: true };
    const wh = Number(wattHours);
    const watts = Number(load);
    const eff = efficiency.trim() === "" ? 85 : Number(efficiency);
    const keep = reserve.trim() === "" ? 20 : Number(reserve);
    if (!Number.isFinite(wh) || wh <= 0 || wh > 20000) {
      return { error: "Battery capacity should be in watt-hours (Wh), above zero. If your UPS lists VA only, check the manual or spec sheet for Wh — VA is not the same number." };
    }
    if (!Number.isFinite(watts) || watts <= 0 || watts > 10000) {
      return { error: "Load should be in watts, above zero. Add up what is actually plugged into the battery outlets — console, TV, router — not everything in the room." };
    }
    if (!Number.isFinite(eff) || eff < 30 || eff > 100) {
      return { error: "Efficiency should be a percentage from 30 to 100. Around 85 is a fair allowance for inverter losses; 100 would be a perfect world that does not exist." };
    }
    if (!Number.isFinite(keep) || keep < 0 || keep > 90) {
      return { error: "Reserve should be a percentage from 0 to 90. Keeping about 20% back means you shut down calmly instead of running the battery flat." };
    }
    const usableWh = wh * (eff / 100) * (1 - keep / 100);
    const runtimeHours = usableWh / watts;
    const fullHours = (wh * (eff / 100)) / watts;
    return { wh, watts, eff, keep, usableWh, runtimeHours, fullHours };
  }, [values]);

  const hasResult = result.runtimeHours !== undefined;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="ups-wh">UPS battery capacity (Wh)</label>
          <input id="ups-wh" type="number" min="0" step="any" inputMode="decimal" placeholder="e.g. 360" value={values.wattHours} onChange={set("wattHours")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "ups-result" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="ups-load">Load on battery outlets (W)</label>
          <input id="ups-load" type="number" min="0" step="any" inputMode="decimal" placeholder="e.g. 180" value={values.load} onChange={set("load")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "ups-result" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="ups-efficiency">Inverter efficiency (%)</label>
          <input id="ups-efficiency" type="number" min="0" max="100" step="any" inputMode="decimal" placeholder="e.g. 85" value={values.efficiency} onChange={set("efficiency")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "ups-result" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="ups-reserve">Reserve to keep back (%)</label>
          <input id="ups-reserve" type="number" min="0" max="100" step="any" inputMode="decimal" placeholder="e.g. 20" value={values.reserve} onChange={set("reserve")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "ups-result" : undefined} />
        </div>
      </div>

      <div className="result-box" id="ups-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter the UPS battery capacity in watt-hours and the watts
            your console, TV and router actually draw. Efficiency and
            reserve have sensible defaults, and you will get a runtime
            estimate plus the time to save and shut down calmly. Your
            numbers stay in your own browser.
          </p>
        )}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && (
          <>
            <p>
              A <strong>{result.wh.toLocaleString("en-GB")} Wh</strong> UPS
              at {result.eff}% efficiency, keeping {result.keep}% in
              reserve, gives about{" "}
              <strong>{result.usableWh.toFixed(0)} Wh</strong> of usable
              energy. At a {result.watts} W load that is roughly{" "}
              <strong>{formatHours(result.runtimeHours)}</strong> before
              you reach your reserve — about{" "}
              {formatHours(result.fullHours)} if you ran it completely
              flat, which you should not plan on.
            </p>
            <p className="muted">
              Treat this as a planning estimate, not a promise. Real
              runtime depends on battery age, temperature and how hard
              the console is working moment to moment. The point of a
              UPS for gaming is a calm save and shutdown, not finishing
              the mission — size it for minutes you trust, not hours you
              hope for.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy UPS runtime result"
          onClick={() =>
            copyResult(
              `${result.wh} Wh UPS at ${result.eff}% efficiency with ${result.keep}% reserve, ${result.watts} W load: about ${formatHours(result.runtimeHours)} runtime to reserve (${formatHours(result.fullHours)} to flat).`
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
