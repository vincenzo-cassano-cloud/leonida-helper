"use client";
import { useEffect, useMemo, useState } from "react";
const STORAGE_KEY = "leonida-hq-controller-battery-life-estimator";
const DEFAULTS = { capacity: "1500", draw: "120", hours: "2", reserve: "15" };
const FIELDS = [
  { key: "capacity", label: "Battery capacity (mAh)", placeholder: "e.g. 1500" },
  { key: "draw", label: "Average current draw (mA)", placeholder: "e.g. 120" },
  { key: "hours", label: "Hours you play per day", placeholder: "e.g. 2" },
  { key: "reserve", label: "Reserve you keep spare (%)", placeholder: "e.g. 15" },
];
const num = (s) => (String(s).trim() === "" ? NaN : Number(s));
export default function ControllerBatteryLife() {
  const [values, setValues] = useState(DEFAULTS);
  const [loaded, setLoaded] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved === "object") setValues((c) => { const n = { ...c }; for (const k of Object.keys(DEFAULTS)) if (typeof saved[k] === "string") n[k] = saved[k]; return n; });
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) { try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(values)); } catch {} } }, [loaded, values]);
  const set = (key) => (e) => setValues((c) => ({ ...c, [key]: e.target.value }));
  async function copyResult(text) {
    try { if (!navigator.clipboard?.writeText) throw new Error("no"); await navigator.clipboard.writeText(text); setCopyMessage("Result copied."); }
    catch { try { const a = document.createElement("textarea"); a.value = text; a.setAttribute("readonly", ""); a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select(); const ok = document.execCommand("copy"); document.body.removeChild(a); setCopyMessage(ok ? "Result copied." : "Copy did not work here — select the result text and copy it manually."); } catch { setCopyMessage("Copy did not work here — select the result text and copy it manually."); } }
  }
  function reset() { setValues(DEFAULTS); setCopyMessage(""); try { window.localStorage.removeItem(STORAGE_KEY); } catch {} }
  const result = useMemo(() => {
    const v = values;
    if (Object.values(v).every((s) => String(s).trim() === "")) return { empty: true };
    const cap = num(v.capacity), draw = num(v.draw), hrs = num(v.hours), res = num(v.reserve);
    if (!(cap > 0 && cap <= 20000)) return { error: "Battery capacity should be in milliamp-hours (mAh), above zero. Check the label or manual; many pads sit between 1000 and 2000 mAh." };
    if (!(draw > 0 && draw <= 2000)) return { error: "Average draw should be in milliamps (mA), above zero. Rumble, lights and headset audio all push it up, so be honest rather than optimistic." };
    if (!(hrs > 0 && hrs <= 24)) return { error: "Hours per day should be above zero and no more than 24. Use a typical day, not your longest session ever." };
    if (!(res >= 0 && res <= 90)) return { error: "Reserve should be a percentage from 0 to 90. Keeping 10 to 20 percent spare means the low-battery warning never catches you mid-mission." };
    const usable = cap * (1 - res / 100);
    const playHours = usable / draw;
    const days = playHours / hrs;
    const fullHours = cap / draw;
    const lines = [
      `A ${cap} mAh battery drawing about ${draw} mA lasts roughly ${fullHours.toFixed(1)} hours flat-out, or about ${playHours.toFixed(1)} hours if you keep ${res}% in reserve.`,
      `At ${hrs} hour${hrs === 1 ? "" : "s"} of play a day, that is around ${days.toFixed(1)} days between charges. Treat it as a planning estimate: battery age, rumble, light bars and headset use all move the real number, so charge the night before a long session rather than trusting the last bar.`,
    ];
    return { lines, copy: `Controller battery: ${cap} mAh at ${draw} mA draw = about ${playHours.toFixed(1)} usable hours with ${res}% reserve, roughly ${days.toFixed(1)} days at ${hrs} h/day.` };
  }, [values]);
  const hasResult = Boolean(result.lines);
  return (
    <div className="tool-panel">
      <div className="field-row">
        {FIELDS.map((f) => (
          <div className="field" key={f.key}>
            <label htmlFor={`controller-battery-life-estimator-${f.key}`}>{f.label}</label>
            <input id={`controller-battery-life-estimator-${f.key}`} type="number" min="0" step="any" inputMode="decimal" placeholder={f.placeholder} value={values[f.key]} onChange={set(f.key)} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "controller-battery-life-estimator-result" : undefined} />
          </div>
        ))}
      </div>
      <div className="result-box" id="controller-battery-life-estimator-result" aria-live="polite">
        {result.empty && <p>Enter your pad's battery capacity and a realistic average draw. We fetch no specifications for you; the label or manual figure is the one worth trusting.</p>}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && result.lines.map((line, i) => <p key={i} className={i > 0 ? "muted" : undefined}>{line}</p>)}
      </div>
      <div className="tool-actions">
        <button type="button" className="copy-btn" disabled={!hasResult} aria-label="Copy Controller Battery Life Estimator result" onClick={() => copyResult(result.copy)}>Copy result</button>
        <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
        <span aria-live="polite">{copyMessage}</span>
      </div>
    </div>
  );
}
