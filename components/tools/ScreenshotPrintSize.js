"use client";
import { useEffect, useMemo, useState } from "react";
const STORAGE_KEY = "leonida-hq-screenshot-print-size-calculator";
const DEFAULTS = { widthPx: "3840", heightPx: "2160", printWidthCm: "60", targetDpi: "150" };
const FIELDS = [
  { key: "widthPx", label: "Image width (pixels)", placeholder: "e.g. 3840" },
  { key: "heightPx", label: "Image height (pixels)", placeholder: "e.g. 2160" },
  { key: "printWidthCm", label: "Print width you fancy (cm)", placeholder: "e.g. 60" },
  { key: "targetDpi", label: "Target sharpness (DPI)", placeholder: "e.g. 150" },
];
const num = (s) => (String(s).trim() === "" ? NaN : Number(s));
export default function ScreenshotPrintSize() {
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
    const widthPx = num(v.widthPx), heightPx = num(v.heightPx), printWidthCm = num(v.printWidthCm), targetDpi = num(v.targetDpi);
    if (!(widthPx >= 100 && widthPx <= 20000)) return { error: "Image width should be in pixels, between 100 and 20,000. Check the file properties of your original capture." };
    if (!(heightPx >= 100 && heightPx <= 20000)) return { error: "Image height should be in pixels, between 100 and 20,000. Check the file properties of your original capture." };
    if (!(printWidthCm >= 5 && printWidthCm <= 300)) return { error: "Print width should be in centimetres, between 5 and 300." };
    if (!(targetDpi >= 50 && targetDpi <= 600)) return { error: "Target sharpness should be between 50 and 600 DPI. Around 150 suits posters viewed at arm's length; 300 is the close-up standard." };
    const aspect = heightPx / widthPx;
    const printHeightCm = printWidthCm * aspect;
    const effectiveDpi = widthPx / (printWidthCm / 2.54);
    const maxWidthCm = (widthPx / targetDpi) * 2.54;
    const maxHeightCm = maxWidthCm * aspect;
    const verdict = effectiveDpi >= 300
      ? "That is close-up sharp — fine even for a print people lean into."
      : effectiveDpi >= 150
        ? "That holds up well at arm's length and across a room, which is how posters are actually viewed."
        : effectiveDpi >= 100
          ? "That will look soft up close but can still work across a room. Consider printing a little smaller."
          : "That is likely to look noticeably soft. Print smaller, or use a higher-resolution capture if you have one.";
    const r1 = (n) => Math.round(n * 10) / 10;
    const lines = [
      `At ${r1(printWidthCm)} cm wide, your print will be about ${r1(printHeightCm)} cm tall (same shape as the image), at roughly ${Math.round(effectiveDpi)} DPI. ${verdict}`,
      `To hit your target of ${Math.round(targetDpi)} DPI, the largest print from this image is about ${r1(maxWidthCm)} x ${r1(maxHeightCm)} cm.`,
      "These figures come only from the numbers you entered. Paper, printer and viewing distance all change how sharp a print feels, so order a small test print before going large.",
    ];
    return { lines, copy: `Screenshot print size: ${widthPx} x ${heightPx} px at ${r1(printWidthCm)} x ${r1(printHeightCm)} cm is about ${Math.round(effectiveDpi)} DPI. Largest at ${Math.round(targetDpi)} DPI: ${r1(maxWidthCm)} x ${r1(maxHeightCm)} cm.` };
  }, [values]);
  const hasResult = Boolean(result.lines);
  return (
    <div className="tool-panel">
      <div className="field-row">
        {FIELDS.map((f) => (
          <div className="field" key={f.key}>
            <label htmlFor={`screenshot-print-size-calculator-${f.key}`}>{f.label}</label>
            <input id={`screenshot-print-size-calculator-${f.key}`} type="number" min="0" step="any" inputMode="decimal" placeholder={f.placeholder} value={values[f.key]} onChange={set(f.key)} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "screenshot-print-size-calculator-result" : undefined} />
          </div>
        ))}
      </div>
      <div className="result-box" id="screenshot-print-size-calculator-result" aria-live="polite">
        {result.empty && <p>Enter your capture's pixel size and the print width you fancy. We calculate from your numbers only; nothing is fetched or sent anywhere.</p>}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && result.lines.map((line, i) => <p key={i} className={i > 0 ? "muted" : undefined}>{line}</p>)}
      </div>
      <div className="tool-actions">
        <button type="button" className="copy-btn" disabled={!hasResult} aria-label="Copy Screenshot Print Size Calculator result" onClick={() => copyResult(result.copy)}>Copy result</button>
        <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
        <span aria-live="polite">{copyMessage}</span>
      </div>
    </div>
  );
}
