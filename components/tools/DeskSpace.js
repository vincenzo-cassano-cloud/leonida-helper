"use client";
import { useEffect, useMemo, useState } from "react";
const STORAGE_KEY = "leonida-hq-desk-space-planner";
const DEFAULTS = {"deskW": "140", "deskD": "70", "monW": "55", "monD": "25", "kbW": "45", "kbD": "15"};
const FIELDS = [{"key": "deskW", "label": "Desk width (cm)", "placeholder": "e.g. 140"}, {"key": "deskD", "label": "Desk depth (cm)", "placeholder": "e.g. 70"}, {"key": "monW", "label": "Monitor stand width (cm)", "placeholder": "e.g. 55"}, {"key": "monD", "label": "Monitor stand depth (cm)", "placeholder": "e.g. 25"}, {"key": "kbW", "label": "Keyboard width (cm)", "placeholder": "e.g. 45"}, {"key": "kbD", "label": "Keyboard depth (cm)", "placeholder": "e.g. 15"}];
const num = (s) => (String(s).trim() === "" ? NaN : Number(s));
export default function DeskSpace() {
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
    
    const dw=num(v.deskW),dd=num(v.deskD),mw=num(v.monW),md=num(v.monD),kw=num(v.kbW),kd=num(v.kbD);
    if([dw,dd,mw,md,kw,kd].some(x=>!(x>0&&x<=500)))return{error:"Every measurement should be in centimetres, above zero. Measure the stand footprint, not the screen diagonal — the stand is what touches the desk."};
    if(mw>dw||kw>dw)return{error:"Something is wider than the desk itself. Check whether you entered screen width instead of stand width, or re-measure the desk."};
    if(md+kd>dd)return{error:"Monitor stand plus keyboard depth exceeds the desk depth, so the keyboard would hang off the front. A monitor arm, a shallower stand or a deeper desk fixes it."};
    const deskArea=dw*dd,used=mw*md+kw*kd,left=deskArea-used,pct=left/deskArea*100,front=dd-md-kd,side=Math.max(dw-mw,dw-kw);
    const lines=[`Your ${dw} x ${dd} cm desk gives ${(deskArea/10000).toFixed(2)} square metres. Monitor stand and keyboard footprints take about ${(used/10000).toFixed(2)} of that, leaving roughly ${pct.toFixed(0)}% of the surface free.`,`Depth-wise you keep ${front.toFixed(0)} cm spare front-to-back, and the widest clear run beside your gear is about ${side.toFixed(0)} cm — that is where a console, notebook or drink has to live. Cables and a mouse need their share too, so treat the free figure as generous.`];
    return{lines,copy:`Desk space: ${dw}x${dd} cm desk, monitor stand ${mw}x${md} cm, keyboard ${kw}x${kd} cm = about ${pct.toFixed(0)}% surface free, ${front.toFixed(0)} cm depth spare.`};
  }, [values]);
  const hasResult = Boolean(result.lines);
  return (
    <div className="tool-panel">
      <div className="field-row">
        {FIELDS.map((f) => (
          <div className="field" key={f.key}>
            <label htmlFor={`desk-space-planner-${f.key}`}>{f.label}</label>
            <input id={`desk-space-planner-${f.key}`} type="number" min="0" step="any" inputMode="decimal" placeholder={f.placeholder} value={values[f.key]} onChange={set(f.key)} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "desk-space-planner-result" : undefined} />
          </div>
        ))}
      </div>
      <div className="result-box" id="desk-space-planner-result" aria-live="polite">
        {result.empty && <p>Measure your desk top, then the footprint of your monitor stand and keyboard. Widths run left to right, depths front to back — a tape measure beats guessing from product photos.</p>}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && result.lines.map((line, i) => <p key={i} className={i > 0 ? "muted" : undefined}>{line}</p>)}
      </div>
      <div className="tool-actions">
        <button type="button" className="copy-btn" disabled={!hasResult} aria-label="Copy Desk Space Planner result" onClick={() => copyResult(result.copy)}>Copy result</button>
        <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
        <span aria-live="polite">{copyMessage}</span>
      </div>
    </div>
  );
}
