"use client";
import { useEffect, useMemo, useState } from "react";
const STORAGE_KEY = "leonida-hq-projector-throw-distance-calculator";
const DEFAULTS = { diagonal: "100", ratioMin: "1.2", ratioMax: "1.6", room: "4" };
const FIELDS = [
  { key: "diagonal", label: "Screen diagonal (inches, 16:9)", placeholder: "e.g. 100" },
  { key: "ratioMin", label: "Throw ratio, shortest (from spec sheet)", placeholder: "e.g. 1.2" },
  { key: "ratioMax", label: "Throw ratio, longest (from spec sheet)", placeholder: "e.g. 1.6" },
  { key: "room", label: "Distance you have, wall to lens (metres)", placeholder: "e.g. 4" },
];
const num = (s) => (String(s).trim() === "" ? NaN : Number(s));
export default function ProjectorThrow() {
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
    const diag = num(v.diagonal), rMin = num(v.ratioMin), rMax = num(v.ratioMax), room = num(v.room);
    if (!(diag >= 30 && diag <= 300)) return { error: "Screen diagonal should be in inches, between 30 and 300. Measure corner to corner of the picture you want, not the wall." };
    if (!(rMin > 0 && rMin <= 5)) return { error: "Shortest throw ratio should be above zero, taken from the projector spec sheet. Short-throw models often sit below 1.0; standard models around 1.2 to 1.8." };
    if (!(rMax >= rMin && rMax <= 6)) return { error: "Longest throw ratio should be the same as or larger than the shortest one. If your projector has a fixed lens, enter the same number twice." };
    if (!(room > 0 && room <= 30)) return { error: "Distance you have should be in metres, above zero. Measure from the screen wall to where the lens would actually sit, not to the back of the shelf." };
    // 16:9 screen: width and height from the diagonal.
    const widthM = diag * 0.0254 * (16 / Math.sqrt(337));
    const heightM = diag * 0.0254 * (9 / Math.sqrt(337));
    const nearM = widthM * rMin;
    const farM = widthM * rMax;
    const fits = room >= nearM && room <= farM;
    const verdict = fits
      ? `Your ${room} m fits: the lens can sit anywhere from ${nearM.toFixed(2)} m to ${farM.toFixed(2)} m from the wall and still fill the screen, using the zoom range.`
      : room < nearM
        ? `Your ${room} m is too close for this screen size. Even at its widest zoom the projector needs about ${nearM.toFixed(2)} m, so shrink the diagonal, move the unit back, or look at a shorter-throw model.`
        : `Your ${room} m is too far for this screen size. At its longest zoom the projector fills the screen from about ${farM.toFixed(2)} m, so move it closer, grow the diagonal, or look at a longer-throw model.`;
    const lines = [
      `A ${diag}-inch 16:9 picture is about ${(widthM * 100).toFixed(0)} cm wide and ${(heightM * 100).toFixed(0)} cm tall. With a throw ratio of ${rMin} to ${rMax}, the lens needs to sit roughly ${nearM.toFixed(2)} to ${farM.toFixed(2)} metres from the wall (about ${(nearM * 3.28084).toFixed(1)} to ${(farM * 3.28084).toFixed(1)} feet).`,
      verdict + " Treat these as planning figures: lens position within the projector body, keystone correction and exact zoom behaviour all nudge the real numbers, so test with the unit on a table before drilling ceiling holes.",
    ];
    return { lines, copy: `Projector throw: ${diag}-inch 16:9 screen (${(widthM * 100).toFixed(0)} cm wide), throw ratio ${rMin}-${rMax} = lens ${nearM.toFixed(2)}-${farM.toFixed(2)} m from wall. Room distance ${room} m ${fits ? "fits" : "does not fit"}.` };
  }, [values]);
  const hasResult = Boolean(result.lines);
  return (
    <div className="tool-panel">
      <div className="field-row">
        {FIELDS.map((f) => (
          <div className="field" key={f.key}>
            <label htmlFor={`projector-throw-distance-calculator-${f.key}`}>{f.label}</label>
            <input id={`projector-throw-distance-calculator-${f.key}`} type="number" min="0" step="any" inputMode="decimal" placeholder={f.placeholder} value={values[f.key]} onChange={set(f.key)} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "projector-throw-distance-calculator-result" : undefined} />
          </div>
        ))}
      </div>
      <div className="result-box" id="projector-throw-distance-calculator-result" aria-live="polite">
        {result.empty && <p>Enter the screen size you want and the throw ratio from the projector spec sheet. We fetch no specifications for you; the spec sheet figures are the ones worth trusting.</p>}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && result.lines.map((line, i) => <p key={i} className={i > 0 ? "muted" : undefined}>{line}</p>)}
      </div>
      <div className="tool-actions">
        <button type="button" className="copy-btn" disabled={!hasResult} aria-label="Copy Projector Throw Distance Calculator result" onClick={() => copyResult(result.copy)}>Copy result</button>
        <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
        <span aria-live="polite">{copyMessage}</span>
      </div>
    </div>
  );
}
