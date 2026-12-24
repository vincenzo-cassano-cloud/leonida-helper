"use client";
import { useEffect, useMemo, useState } from "react";
const STORAGE_KEY = "leonida-hq-speaker-placement-calculator";
const DEFAULTS = {"dist": "2.5", "angle": "25"};
const FIELDS = [{"key": "dist", "label": "Distance from seat to screen (m)", "placeholder": "e.g. 2.5"}, {"key": "angle", "label": "Angle to each speaker (degrees)", "placeholder": "e.g. 25"}];
const num = (s) => (String(s).trim() === "" ? NaN : Number(s));
export default function SpeakerPlacement() {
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
    
    const d=num(v.dist),a=num(v.angle);
    if(!(d>0&&d<=30))return{error:"Listening distance should be in metres, above zero — measure from your seat to the screen, not wall to wall."};
    if(!(a>=5&&a<=60))return{error:"Angle should be between 5 and 60 degrees. Most stereo setups start around 22 to 30 degrees each side; wider is not automatically better."};
    const rad=a*Math.PI/180,sep=2*d*Math.tan(rad),each=d/Math.cos(rad),offset=d*Math.tan(rad);
    const lines=[`Sitting ${d} m from the screen with speakers at ${a} degrees each side puts them about ${sep.toFixed(2)} m apart — roughly ${offset.toFixed(2)} m left and right of centre.`,`Each speaker then sits about ${each.toFixed(2)} m from your ears. Aim them roughly at your listening position, keep both at the same height, and if one ends up in a corner while the other is in open space, expect the corner one to sound boomier.`];
    return{lines,copy:`Speaker placement: ${d} m listening distance at ${a} degrees = speakers about ${sep.toFixed(2)} m apart, ${each.toFixed(2)} m from ears.`};
  }, [values]);
  const hasResult = Boolean(result.lines);
  return (
    <div className="tool-panel">
      <div className="field-row">
        {FIELDS.map((f) => (
          <div className="field" key={f.key}>
            <label htmlFor={`speaker-placement-calculator-${f.key}`}>{f.label}</label>
            <input id={`speaker-placement-calculator-${f.key}`} type="number" min="0" step="any" inputMode="decimal" placeholder={f.placeholder} value={values[f.key]} onChange={set(f.key)} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "speaker-placement-calculator-result" : undefined} />
          </div>
        ))}
      </div>
      <div className="result-box" id="speaker-placement-calculator-result" aria-live="polite">
        {result.empty && <p>Measure from where your head actually rests to the screen, then pick an angle. Around 22 to 30 degrees each side is a common starting point for stereo — your ears get the final vote.</p>}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && result.lines.map((line, i) => <p key={i} className={i > 0 ? "muted" : undefined}>{line}</p>)}
      </div>
      <div className="tool-actions">
        <button type="button" className="copy-btn" disabled={!hasResult} aria-label="Copy Speaker Placement Calculator result" onClick={() => copyResult(result.copy)}>Copy result</button>
        <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
        <span aria-live="polite">{copyMessage}</span>
      </div>
    </div>
  );
}
