"use client";
import { useEffect, useMemo, useState } from "react";
const STORAGE_KEY = "leonida-hq-capture-storage-estimator";
const DEFAULTS = {"bitrate": "25", "minutes": "30", "weeks": "8", "free": "100"};
const FIELDS = [{"key": "bitrate", "label": "Capture bitrate (Mbps)", "placeholder": "e.g. 25"}, {"key": "minutes", "label": "Minutes recorded per week", "placeholder": "e.g. 30"}, {"key": "weeks", "label": "Weeks you keep clips", "placeholder": "e.g. 8"}, {"key": "free", "label": "Free space available (GB)", "placeholder": "e.g. 100"}];
const num = (s) => (String(s).trim() === "" ? NaN : Number(s));
export default function CaptureStorage() {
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
    
    const b=num(v.bitrate),m=num(v.minutes),w=num(v.weeks),f=num(v.free);
    if(!(b>0&&b<=500))return{error:"Bitrate should be in megabits per second, above zero. Work it out from a real clip: file size in MB times 8, divided by the clip length in seconds."};
    if(!(m>0&&m<=10080))return{error:"Minutes per week should be above zero. Be honest about the clips you never watch again — they still take space."};
    if(!(w>0&&w<=520))return{error:"Weeks kept should be above zero. If clips live on the drive forever, enter a large number and watch the total climb."};
    if(!(f>0&&f<=100000))return{error:"Free space should be in gigabytes, above zero — read it from your console storage screen, not the box."};
    const perWeek=b*60*m/8/1000,total=perWeek*w,pct=total/f*100,fill=f/perWeek;
    const lines=[`At ${b} Mbps, ${m} minutes a week makes about ${perWeek.toFixed(2)} GB of new clips weekly. Keeping ${w} weeks of them means roughly ${total.toFixed(1)} GB sitting on the drive — ${pct.toFixed(0)}% of your ${f} GB free.`,`At that pace your free space lasts about ${fill.toFixed(1)} weeks of captures alone, before game installs and patches take their share. This is an estimate: variable-bitrate capture makes quiet scenes smaller and busy ones larger.`];
    return{lines,copy:`Capture storage: ${b} Mbps, ${m} min/week, kept ${w} weeks = about ${total.toFixed(1)} GB (${perWeek.toFixed(2)} GB/week), ${pct.toFixed(0)}% of ${f} GB free.`};
  }, [values]);
  const hasResult = Boolean(result.lines);
  return (
    <div className="tool-panel">
      <div className="field-row">
        {FIELDS.map((f) => (
          <div className="field" key={f.key}>
            <label htmlFor={`capture-storage-estimator-${f.key}`}>{f.label}</label>
            <input id={`capture-storage-estimator-${f.key}`} type="number" min="0" step="any" inputMode="decimal" placeholder={f.placeholder} value={values[f.key]} onChange={set(f.key)} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "capture-storage-estimator-result" : undefined} />
          </div>
        ))}
      </div>
      <div className="result-box" id="capture-storage-estimator-result" aria-live="polite">
        {result.empty && <p>Enter your capture bitrate (check one clip: file size in MB x 8, divided by its length in seconds), how many minutes you record in a typical week, and how long clips sit before you delete or move them.</p>}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && result.lines.map((line, i) => <p key={i} className={i > 0 ? "muted" : undefined}>{line}</p>)}
      </div>
      <div className="tool-actions">
        <button type="button" className="copy-btn" disabled={!hasResult} aria-label="Copy Capture Storage Estimator result" onClick={() => copyResult(result.copy)}>Copy result</button>
        <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
        <span aria-live="polite">{copyMessage}</span>
      </div>
    </div>
  );
}
