"use client";
import { useEffect, useMemo, useState } from "react";
const STORAGE_KEY = "leonida-hq-acoustic-panel-coverage-calculator";
const DEFAULTS = { wallLength: "4", wallHeight: "2.5", panelWidth: "60", panelHeight: "60", coverage: "30", spare: "10" };
const FIELDS = [
  { key: "wallLength", label: "Wall length (metres)", placeholder: "e.g. 4" },
  { key: "wallHeight", label: "Wall height (metres)", placeholder: "e.g. 2.5" },
  { key: "panelWidth", label: "Panel width (cm)", placeholder: "e.g. 60" },
  { key: "panelHeight", label: "Panel height (cm)", placeholder: "e.g. 60" },
  { key: "coverage", label: "Target coverage of this wall (%)", placeholder: "e.g. 30" },
  { key: "spare", label: "Spare panels allowance (%)", placeholder: "e.g. 10" },
];
const num = (s) => (String(s).trim() === "" ? NaN : Number(s));
export default function AcousticPanelCoverage() {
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
    const wallLength = num(v.wallLength), wallHeight = num(v.wallHeight), panelWidth = num(v.panelWidth), panelHeight = num(v.panelHeight), coverage = num(v.coverage), spare = num(v.spare);
    if (!(wallLength >= 0.5 && wallLength <= 30)) return { error: "Wall length should be in metres, between 0.5 and 30. Measure the wall you actually plan to treat." };
    if (!(wallHeight >= 0.5 && wallHeight <= 10)) return { error: "Wall height should be in metres, between 0.5 and 10." };
    if (!(panelWidth >= 10 && panelWidth <= 300)) return { error: "Panel width should be in centimetres, between 10 and 300, from the product listing you are considering." };
    if (!(panelHeight >= 10 && panelHeight <= 300)) return { error: "Panel height should be in centimetres, between 10 and 300, from the product listing you are considering." };
    if (!(coverage > 0 && coverage <= 100)) return { error: "Target coverage should be above 0 and at most 100 percent. Partial coverage at reflection points usually beats covering everything." };
    if (!(spare >= 0 && spare <= 100)) return { error: "Spare allowance should be between 0 and 100 percent. Around 10 percent covers a miscut or a change of layout." };
    const wallArea = wallLength * wallHeight;
    const targetArea = wallArea * coverage / 100;
    const panelArea = (panelWidth / 100) * (panelHeight / 100);
    const panels = Math.ceil(targetArea / panelArea);
    const buy = Math.ceil(panels * (1 + spare / 100));
    const actual = panels * panelArea / wallArea * 100;
    const lines = [
      `Your wall is about ${wallArea.toFixed(2)} m². Covering ${coverage}% of it means treating roughly ${targetArea.toFixed(2)} m², and each ${panelWidth} x ${panelHeight} cm panel covers ${panelArea.toFixed(3)} m².`,
      `That works out to ${panels} panel${panels === 1 ? "" : "s"} fitted (about ${actual.toFixed(1)}% of the wall once rounded up). With a ${spare}% spare allowance, buy ${buy}. Panels tame echo inside the room; they do not soundproof it, so place them at the side-wall reflection points first and listen before adding more.`,
    ];
    return { lines, copy: `Acoustic panels: wall ${wallLength} x ${wallHeight} m (${wallArea.toFixed(2)} m²), target ${coverage}%, panels ${panelWidth} x ${panelHeight} cm. Fit ${panels}, buy ${buy} with ${spare}% spare.` };
  }, [values]);
  const hasResult = Boolean(result.lines);
  return (
    <div className="tool-panel">
      <div className="field-row">
        {FIELDS.map((f) => (
          <div className="field" key={f.key}>
            <label htmlFor={`acoustic-panel-coverage-calculator-${f.key}`}>{f.label}</label>
            <input id={`acoustic-panel-coverage-calculator-${f.key}`} type="number" min="0" step="any" inputMode="decimal" placeholder={f.placeholder} value={values[f.key]} onChange={set(f.key)} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "acoustic-panel-coverage-calculator-result" : undefined} />
          </div>
        ))}
      </div>
      <div className="result-box" id="acoustic-panel-coverage-calculator-result" aria-live="polite">
        {result.empty && <p>Measure the wall you plan to treat, note the panel size from the listing you are considering, and pick a target coverage. We fetch no product data for you.</p>}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && result.lines.map((line, i) => <p key={i} className={i > 0 ? "muted" : undefined}>{line}</p>)}
      </div>
      <div className="tool-actions">
        <button type="button" className="copy-btn" disabled={!hasResult} aria-label="Copy Acoustic Panel Coverage Calculator result" onClick={() => copyResult(result.copy)}>Copy result</button>
        <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
        <span aria-live="polite">{copyMessage}</span>
      </div>
    </div>
  );
}
