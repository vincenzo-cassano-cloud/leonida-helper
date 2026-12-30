"use client";
import { useEffect, useMemo, useState } from "react";
const STORAGE_KEY = "leonida-hq-bias-light-length-calculator";
const DEFAULTS = { width: "123", height: "71", inset: "5", slack: "10", watts: "5" };
const FIELDS = [
  { key: "width", label: "TV width (cm, outer edge to edge)", placeholder: "e.g. 123" },
  { key: "height", label: "TV height (cm, outer edge to edge)", placeholder: "e.g. 71" },
  { key: "inset", label: "Inset from each edge (cm)", placeholder: "e.g. 5" },
  { key: "slack", label: "Extra slack for corners and cable (%)", placeholder: "e.g. 10" },
  { key: "watts", label: "Strip power from its label (watts per metre)", placeholder: "e.g. 5" },
];
const num = (s) => (String(s).trim() === "" ? NaN : Number(s));
export default function BiasLightLength() {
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
    const width = num(v.width), height = num(v.height), inset = num(v.inset), slack = num(v.slack), watts = num(v.watts);
    if (!(width >= 40 && width <= 300)) return { error: "TV width should be in centimetres, between 40 and 300. Measure the outer edges of the set, not just the picture." };
    if (!(height >= 25 && height <= 200)) return { error: "TV height should be in centimetres, between 25 and 200. Leave the stand out of the measurement." };
    if (!(inset >= 0 && inset < Math.min(width, height) / 2)) return { error: "Inset should be zero or more, and smaller than half the screen height. A few centimetres in from each edge is typical." };
    if (!(slack >= 0 && slack <= 50)) return { error: "Extra slack should be between 0 and 50 percent. Around 10 percent covers corners and the run to power for most setups." };
    if (!(watts > 0 && watts <= 30)) return { error: "Strip power should be the watts-per-metre figure from the product label, above zero. If the label gives total watts for a known length, divide total by length first." };
    const runW = width - inset * 2;
    const runH = height - inset * 2;
    const threeM = (runW + runH * 2) / 100;
    const fourM = (runW * 2 + runH * 2) / 100;
    const buyThree = Math.ceil(threeM * (1 + slack / 100) * 2) / 2;
    const buyFour = Math.ceil(fourM * (1 + slack / 100) * 2) / 2;
    const lines = [
      `With a ${inset} cm inset, each horizontal run is about ${runW.toFixed(0)} cm and each vertical run about ${runH.toFixed(0)} cm. A three-sided U (top and both sides) needs roughly ${threeM.toFixed(2)} m of strip; all four sides need about ${fourM.toFixed(2)} m.`,
      `Adding ${slack}% slack and rounding up to the nearest half metre, buy at least ${buyThree.toFixed(1)} m for three sides or ${buyFour.toFixed(1)} m for four. At ${watts} W per metre, the fitted strip draws roughly ${(threeM * watts).toFixed(1)} W (three sides) or ${(fourM * watts).toFixed(1)} W (four sides) at full brightness — check that against your power supply or TV USB port rating before relying on it. Trim only where the strip's cut marks allow, and test the glow before sticking anything down for good.`,
    ];
    return { lines, copy: `Bias light: TV ${width} x ${height} cm, ${inset} cm inset. Three sides ${threeM.toFixed(2)} m (buy ${buyThree.toFixed(1)} m), four sides ${fourM.toFixed(2)} m (buy ${buyFour.toFixed(1)} m), about ${(fourM * watts).toFixed(1)} W at ${watts} W/m.` };
  }, [values]);
  const hasResult = Boolean(result.lines);
  return (
    <div className="tool-panel">
      <div className="field-row">
        {FIELDS.map((f) => (
          <div className="field" key={f.key}>
            <label htmlFor={`bias-light-length-calculator-${f.key}`}>{f.label}</label>
            <input id={`bias-light-length-calculator-${f.key}`} type="number" min="0" step="any" inputMode="decimal" placeholder={f.placeholder} value={values[f.key]} onChange={set(f.key)} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "bias-light-length-calculator-result" : undefined} />
          </div>
        ))}
      </div>
      <div className="result-box" id="bias-light-length-calculator-result" aria-live="polite">
        {result.empty && <p>Measure the outer width and height of your TV, choose how far in from the edges the strip will sit, and enter the watts-per-metre figure from the strip label. We fetch no product data for you.</p>}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && result.lines.map((line, i) => <p key={i} className={i > 0 ? "muted" : undefined}>{line}</p>)}
      </div>
      <div className="tool-actions">
        <button type="button" className="copy-btn" disabled={!hasResult} aria-label="Copy Bias Light Length Calculator result" onClick={() => copyResult(result.copy)}>Copy result</button>
        <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
        <span aria-live="polite">{copyMessage}</span>
      </div>
    </div>
  );
}
