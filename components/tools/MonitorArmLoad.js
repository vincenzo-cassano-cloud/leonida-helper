"use client";
import { useEffect, useMemo, useState } from "react";
const STORAGE_KEY = "leonida-hq-monitor-arm-load-checker";
const DEFAULTS = {"monitor": "5.5", "extras": "0.3", "capacity": "9", "margin": "20"};
const FIELDS = [{"key": "monitor", "label": "Monitor weight without stand (kg)", "placeholder": "e.g. 5.5"}, {"key": "extras", "label": "Accessories on the arm (kg)", "placeholder": "e.g. 0.3"}, {"key": "capacity", "label": "Arm rated capacity (kg)", "placeholder": "e.g. 9"}, {"key": "margin", "label": "Safety margin you want (%)", "placeholder": "e.g. 20"}];
const num = (s) => (String(s).trim() === "" ? NaN : Number(s));
export default function MonitorArmLoad() {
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
    
    const mon=num(v.monitor),ex=num(v.extras),cap=num(v.capacity),mar=num(v.margin);
    if(!(mon>0&&mon<=60))return{error:"Monitor weight should be in kilograms, above zero, without the stand. The spec sheet lists it; guessing from screen size is how arms sag."};
    if(!(ex>=0&&ex<=20))return{error:"Accessories weight should be zero or more — webcams, light bars and cable bundles all count, even if each feels like nothing."};
    if(!(cap>0&&cap<=60))return{error:"Rated capacity should be in kilograms, above zero, from the arm manual. If a listing gives a range, use the lower figure."};
    if(!(mar>=0&&mar<=80))return{error:"Safety margin should be a percentage from 0 to 80. Around 20% spare is a sensible cushion for gas-spring arms."};
    const load=mon+ex,pct=load/cap*100,head=cap-load,allowed=cap*(1-mar/100),ok=load<=allowed;
    const lines=[`Total load is ${load.toFixed(1)} kg against a ${cap} kg rating — ${pct.toFixed(0)}% of capacity, with ${head.toFixed(1)} kg of headroom.`,`Keeping your ${mar}% margin means staying under ${allowed.toFixed(1)} kg, so this setup ${ok?"holds the margin comfortably":"breaks your margin — choose a stronger arm or shed accessories"}. Ratings assume correct tension adjustment and a desk edge that can take the clamp; a wobbly desktop fails before the arm does.`];
    return{lines,copy:`Monitor arm load: ${load.toFixed(1)} kg on a ${cap} kg arm = ${pct.toFixed(0)}% of capacity, ${head.toFixed(1)} kg headroom, ${mar}% margin ${ok?"held":"not held"}.`};
  }, [values]);
  const hasResult = Boolean(result.lines);
  return (
    <div className="tool-panel">
      <div className="field-row">
        {FIELDS.map((f) => (
          <div className="field" key={f.key}>
            <label htmlFor={`monitor-arm-load-checker-${f.key}`}>{f.label}</label>
            <input id={`monitor-arm-load-checker-${f.key}`} type="number" min="0" step="any" inputMode="decimal" placeholder={f.placeholder} value={values[f.key]} onChange={set(f.key)} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "monitor-arm-load-checker-result" : undefined} />
          </div>
        ))}
      </div>
      <div className="result-box" id="monitor-arm-load-checker-result" aria-live="polite">
        {result.empty && <p>Use the monitor weight without its stand — that is what the arm carries. Add anything else mounted with it, then the capacity printed in the arm manual, not the marketplace headline.</p>}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && result.lines.map((line, i) => <p key={i} className={i > 0 ? "muted" : undefined}>{line}</p>)}
      </div>
      <div className="tool-actions">
        <button type="button" className="copy-btn" disabled={!hasResult} aria-label="Copy Monitor Arm Load Checker result" onClick={() => copyResult(result.copy)}>Copy result</button>
        <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
        <span aria-live="polite">{copyMessage}</span>
      </div>
    </div>
  );
}
