"use client";
import { useEffect, useMemo, useState } from "react";
const STORAGE_KEY = "leonida-hq-room-mode-calculator";
const DEFAULTS = { length: "5", width: "4", height: "2.5" };
const FIELDS = [
  { key: "length", label: "Room length (metres)", placeholder: "e.g. 5" },
  { key: "width", label: "Room width (metres)", placeholder: "e.g. 4" },
  { key: "height", label: "Room height (metres)", placeholder: "e.g. 2.5" },
];
const num = (s) => (String(s).trim() === "" ? NaN : Number(s));
const SPEED = 343; // speed of sound in air, metres per second, room temperature
export default function RoomModeCalculator() {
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
    const length = num(v.length), width = num(v.width), height = num(v.height);
    if (!(length >= 1 && length <= 30)) return { error: "Room length should be in metres, between 1 and 30. Measure wall to wall." };
    if (!(width >= 1 && width <= 30)) return { error: "Room width should be in metres, between 1 and 30. Measure wall to wall." };
    if (!(height >= 1.5 && height <= 10)) return { error: "Room height should be in metres, between 1.5 and 10, floor to ceiling." };
    const dims = [["length", length], ["width", width], ["height", height]];
    const modes = dims.map(([name, d]) => {
      const base = SPEED / (2 * d);
      return { name, d, list: [base, base * 2, base * 3] };
    });
    const all = modes.flatMap((m) => m.list.map((f) => ({ f, name: m.name }))).sort((a, b) => a.f - b.f);
    let close = null;
    for (let i = 1; i < all.length; i++) {
      if (all[i].f - all[i - 1].f <= 5 && all[i].name !== all[i - 1].name) { close = [all[i - 1], all[i]]; break; }
    }
    const fmt = (f) => `${f.toFixed(1)} Hz`;
    const lines = modes.map((m) => `Across the ${m.name} (${m.d} m), the first axial modes land near ${m.list.map(fmt).join(", ")}. Bass notes near those frequencies tend to boom in some seats and thin out in others.`);
    lines.push(close
      ? `Watch out: the ${close[0].name} mode near ${fmt(close[0].f)} and the ${close[1].name} mode near ${fmt(close[1].f)} sit close together, so that region can boom hard. Moving the subwoofer or your seat a little often helps more than turning anything up.`
      : "No two of these modes pile up within 5 Hz of each other, which is good news: boom should be easier to tame with placement and a modest subwoofer level.");
    lines.push("These are simple axial estimates from your measurements, not a measurement of your actual room. Furniture, openings and wall construction all shift the real result, so trust your ears from your seat.");
    return { lines, copy: `Room modes for ${length} x ${width} x ${height} m: ` + modes.map((m) => `${m.name} ${m.list.map(fmt).join("/")}`).join("; ") + "." };
  }, [values]);
  const hasResult = Boolean(result.lines);
  return (
    <div className="tool-panel">
      <div className="field-row">
        {FIELDS.map((f) => (
          <div className="field" key={f.key}>
            <label htmlFor={`room-mode-calculator-${f.key}`}>{f.label}</label>
            <input id={`room-mode-calculator-${f.key}`} type="number" min="0" step="any" inputMode="decimal" placeholder={f.placeholder} value={values[f.key]} onChange={set(f.key)} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "room-mode-calculator-result" : undefined} />
          </div>
        ))}
      </div>
      <div className="result-box" id="room-mode-calculator-result" aria-live="polite">
        {result.empty && <p>Measure your room wall to wall and floor to ceiling, in metres. We calculate from your numbers only; nothing is fetched or sent anywhere.</p>}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && result.lines.map((line, i) => <p key={i} className={i > 0 ? "muted" : undefined}>{line}</p>)}
      </div>
      <div className="tool-actions">
        <button type="button" className="copy-btn" disabled={!hasResult} aria-label="Copy Room Mode Calculator result" onClick={() => copyResult(result.copy)}>Copy result</button>
        <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
        <span aria-live="polite">{copyMessage}</span>
      </div>
    </div>
  );
}
