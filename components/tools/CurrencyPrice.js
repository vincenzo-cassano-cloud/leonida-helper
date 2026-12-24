"use client";
import { useEffect, useMemo, useState } from "react";
const STORAGE_KEY = "leonida-hq-currency-price-converter";
const DEFAULTS = {"price": "79.99", "rate": "0.79", "fee": "2.5", "tax": "0"};
const FIELDS = [{"key": "price", "label": "Price in foreign currency", "placeholder": "e.g. 79.99"}, {"key": "rate", "label": "Exchange rate (home per 1 foreign)", "placeholder": "e.g. 0.79"}, {"key": "fee", "label": "Card / conversion fee (%)", "placeholder": "e.g. 2.5"}, {"key": "tax", "label": "Tax or duty added (%)", "placeholder": "e.g. 0"}];
const num = (s) => (String(s).trim() === "" ? NaN : Number(s));
export default function CurrencyPrice() {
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
    
    const p=num(v.price),r=num(v.rate),fee=num(v.fee),tax=num(v.tax);
    if(!(p>0&&p<=1000000))return{error:"Foreign price should be above zero, exactly as listed before any conversion."};
    if(!(r>0&&r<=10000))return{error:"Exchange rate should be home currency per one foreign unit, above zero. Check the direction: if 1 foreign unit buys 0.79 at home, enter 0.79."};
    if(!(fee>=0&&fee<=30))return{error:"Card fee should be a percentage from 0 to 30. Many cards add around 2 to 3 percent on foreign purchases; check your terms."};
    if(!(tax>=0&&tax<=100))return{error:"Tax or duty should be a percentage from 0 to 100. Enter zero if the price already includes it."};
    const base=p*r,feeAmt=base*fee/100,taxed=(base+feeAmt)*(1+tax/100),extra=taxed-base;
    const lines=[`${p.toFixed(2)} foreign at a rate of ${r} converts to ${base.toFixed(2)} in home currency before fees.`,`Adding a ${fee}% card fee${tax>0?` and ${tax}% tax`:""} brings the real total to about ${taxed.toFixed(2)} — ${extra.toFixed(2)} more than the headline conversion. Compare that figure, not the foreign sticker, against buying at home, and remember region locks and account rules can matter more than the saving.`];
    return{lines,copy:`Currency price: ${p.toFixed(2)} foreign at rate ${r} = ${base.toFixed(2)} home, about ${taxed.toFixed(2)} after ${fee}% fee${tax>0?` and ${tax}% tax`:""}.`};
  }, [values]);
  const hasResult = Boolean(result.lines);
  return (
    <div className="tool-panel">
      <div className="field-row">
        {FIELDS.map((f) => (
          <div className="field" key={f.key}>
            <label htmlFor={`currency-price-converter-${f.key}`}>{f.label}</label>
            <input id={`currency-price-converter-${f.key}`} type="number" min="0" step="any" inputMode="decimal" placeholder={f.placeholder} value={values[f.key]} onChange={set(f.key)} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "currency-price-converter-result" : undefined} />
          </div>
        ))}
      </div>
      <div className="result-box" id="currency-price-converter-result" aria-live="polite">
        {result.empty && <p>Enter the foreign price and the rate your bank actually gives you — home currency per one unit of foreign. We fetch no live rates; a rate you type is a rate you can verify.</p>}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && result.lines.map((line, i) => <p key={i} className={i > 0 ? "muted" : undefined}>{line}</p>)}
      </div>
      <div className="tool-actions">
        <button type="button" className="copy-btn" disabled={!hasResult} aria-label="Copy Currency Price Converter result" onClick={() => copyResult(result.copy)}>Copy result</button>
        <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
        <span aria-live="polite">{copyMessage}</span>
      </div>
    </div>
  );
}
