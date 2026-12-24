"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-controller-charge-time-calculator";
const DEFAULTS = { capacity: "1500", voltage: "3.7", watts: "10", efficiency: "85" };

function formatHours(hours) {
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m} minutes`;
  if (m === 0) return `${h} hour${h === 1 ? "" : "s"}`;
  return `${h} hour${h === 1 ? "" : "s"} ${m} minutes`;
}

export default function ControllerChargeTime() {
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
    const { capacity, voltage, watts, efficiency } = values;
    if (capacity.trim() === "" || watts.trim() === "") return { empty: true };
    const mah = Number(capacity);
    const volts = voltage.trim() === "" ? 3.7 : Number(voltage);
    const chargerWatts = Number(watts);
    const eff = efficiency.trim() === "" ? 85 : Number(efficiency);
    if (!Number.isFinite(mah) || mah < 100 || mah > 20000) {
      return { error: "Battery capacity should be in mAh, roughly 100 to 20,000. Most console controllers sit somewhere around 1,000–2,000 mAh — check the label or manual if unsure." };
    }
    if (!Number.isFinite(volts) || volts < 1 || volts > 24) {
      return { error: "Battery voltage is usually about 3.7 V for a controller cell. Leave it at 3.7 unless the label says otherwise." };
    }
    if (!Number.isFinite(chargerWatts) || chargerWatts <= 0 || chargerWatts > 240) {
      return { error: "Charger power should be in watts, above zero. A basic USB port might give 2.5–5 W; a phone charger often 10–20 W. The controller may not accept all of it." };
    }
    if (!Number.isFinite(eff) || eff < 30 || eff > 100) {
      return { error: "Efficiency should be a percentage from 30 to 100. Around 85 is a fair allowance for charging losses; 100 would be a perfect world that does not exist." };
    }
    const wattHours = (mah / 1000) * volts;
    const fullHours = wattHours / (chargerWatts * (eff / 100));
    // A 20% to 80% top-up moves 60% of the full charge.
    const topUpHours = fullHours * 0.6;
    return { mah, volts, chargerWatts, eff, wattHours, fullHours, topUpHours };
  }, [values]);

  const hasResult = result.fullHours !== undefined;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="cct-capacity">Battery capacity (mAh)</label>
          <input id="cct-capacity" type="number" min="0" step="any" inputMode="decimal" placeholder="e.g. 1500" value={values.capacity} onChange={set("capacity")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "cct-result" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="cct-voltage">Battery voltage (V)</label>
          <input id="cct-voltage" type="number" min="0" step="any" inputMode="decimal" placeholder="e.g. 3.7" value={values.voltage} onChange={set("voltage")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "cct-result" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="cct-watts">Charger power (W)</label>
          <input id="cct-watts" type="number" min="0" step="any" inputMode="decimal" placeholder="e.g. 10" value={values.watts} onChange={set("watts")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "cct-result" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="cct-efficiency">Charging efficiency (%)</label>
          <input id="cct-efficiency" type="number" min="0" max="100" step="any" inputMode="decimal" placeholder="e.g. 85" value={values.efficiency} onChange={set("efficiency")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "cct-result" : undefined} />
        </div>
      </div>

      <div className="result-box" id="cct-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter the battery capacity in mAh and the charger power in
            watts. Voltage and efficiency have sensible defaults if you
            are unsure, and you will get an estimated full-charge time
            plus a 20–80% top-up time. Your numbers stay in your own
            browser.
          </p>
        )}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && (
          <>
            <p>
              A <strong>{result.mah.toLocaleString("en-GB")} mAh</strong>{" "}
              battery at {result.volts} V holds about{" "}
              <strong>{result.wattHours.toFixed(1)} Wh</strong>. On a{" "}
              {result.chargerWatts} W charger at {result.eff}% efficiency,
              a full charge from empty takes roughly{" "}
              <strong>{formatHours(result.fullHours)}</strong>, and a
              20–80% top-up about{" "}
              <strong>{formatHours(result.topUpHours)}</strong>.
            </p>
            <p className="muted">
              Treat this as a planning estimate, not a promise. Real
              controllers limit how fast they accept charge and slow down
              near full to protect the battery, so the last stretch often
              takes longer than the maths suggests — and a bigger charger
              than the controller accepts buys you nothing.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy controller charge time result"
          onClick={() =>
            copyResult(
              `${result.mah} mAh at ${result.volts} V (${result.wattHours.toFixed(1)} Wh) on a ${result.chargerWatts} W charger: full charge about ${formatHours(result.fullHours)}, 20-80% top-up about ${formatHours(result.topUpHours)}.`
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
