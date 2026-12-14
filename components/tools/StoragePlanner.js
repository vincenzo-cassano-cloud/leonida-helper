"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-storage-planner";

function fmt(n) {
  return n.toLocaleString("en-GB", { maximumFractionDigits: 1 });
}

export default function StoragePlanner() {
  const [total, setTotal] = useState("825");
  const [used, setUsed] = useState("500");
  const [install, setInstall] = useState("100");
  const [reserve, setReserve] = useState("50");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      if (saved) {
        if (typeof saved.total === "string") setTotal(saved.total);
        if (typeof saved.used === "string") setUsed(saved.used);
        if (typeof saved.install === "string") setInstall(saved.install);
        if (typeof saved.reserve === "string") setReserve(saved.reserve);
      }
    } catch {
      // Saved values are optional; ignore unreadable storage.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    // Do not overwrite saved values with defaults before restore has run.
    if (!loaded) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ total, used, install, reserve })
      );
    } catch {
      // Storage may be unavailable; the calculator still works.
    }
  }, [loaded, total, used, install, reserve]);


  const [copyMessage, setCopyMessage] = useState("");

  async function copyResult(text) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("no clipboard");
      await navigator.clipboard.writeText(text);
      setCopyMessage("Result copied.");
    } catch {
      try {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(area);
        setCopyMessage(
          copied
            ? "Result copied."
            : "Copy did not work here — select the result text and copy it manually."
        );
      } catch {
        setCopyMessage(
          "Copy did not work here — select the result text and copy it manually."
        );
      }
    }
  }

  function reset() {
    setTotal("825");
    setUsed("500");
    setInstall("100");
    setReserve("50");
    setCopyMessage("");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Resetting the visible values still works without storage.
    }
  }

  const result = useMemo(() => {
    const fields = [
      ["total drive size", total],
      ["space already used", used],
      ["install size", install],
      ["reserve", reserve],
    ];
    if (fields.some(([, value]) => value.trim() === "")) {
      return { empty: true };
    }
    const [totalGb, usedGb, installGb, reserveGb] = fields.map(([, v]) =>
      Number(v)
    );
    if ([totalGb, usedGb, installGb, reserveGb].some((n) => !Number.isFinite(n))) {
      return { error: "Please enter numbers only, in gigabytes (GB)." };
    }
    if (totalGb <= 0) {
      return { error: "Enter your total drive size above zero, in GB." };
    }
    if (usedGb < 0 || installGb <= 0 || reserveGb < 0) {
      return {
        error:
          "Used space and reserve can be zero, but the install size must be above zero.",
      };
    }
    if (usedGb > totalGb) {
      return {
        error:
          "Used space cannot be larger than the total drive size. Check the numbers in your console storage settings.",
      };
    }
    if (installGb > 20000 || reserveGb > totalGb) {
      return {
        error:
          "The reserve cannot be larger than the whole drive, and an install over 20,000 GB is larger than home console drives get. Check those two numbers.",
      };
    }
    if (totalGb > 20000) {
      return {
        error:
          "That is over 20,000 GB (20 terabytes), larger than home console drives get. Check whether a size was shown in MB instead of GB.",
      };
    }

    const freeNow = totalGb - usedGb;
    const freeAfter = freeNow - installGb;
    const fits = freeAfter >= 0;
    const keepsReserve = freeAfter >= reserveGb;
    const shortBy = fits ? 0 : Math.abs(freeAfter);
    const percentUsedAfter = ((usedGb + installGb) / totalGb) * 100;

    return { freeNow, freeAfter, fits, keepsReserve, shortBy, percentUsedAfter, reserveGb };
  }, [total, used, install, reserve]);

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="storage-total">Total drive size (GB)</label>
          <input id="storage-total" type="number" min="0" max="20000" step="1" inputMode="decimal" placeholder="e.g. 825" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "storage-result" : undefined} value={total} onChange={(e) => setTotal(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="storage-used">Space already used (GB)</label>
          <input id="storage-used" type="number" min="0" max="20000" step="1" inputMode="decimal" placeholder="e.g. 500" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "storage-result" : undefined} value={used} onChange={(e) => setUsed(e.target.value)} />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="storage-install">Install size you want to add (GB)</label>
          <input id="storage-install" type="number" min="0" max="20000" step="1" inputMode="decimal" placeholder="e.g. 100" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "storage-result" : undefined} value={install} onChange={(e) => setInstall(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="storage-reserve">Free space to keep in reserve (GB)</label>
          <input id="storage-reserve" type="number" min="0" max="20000" step="1" inputMode="decimal" placeholder="e.g. 50" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "storage-result" : undefined} value={reserve} onChange={(e) => setReserve(e.target.value)} />
        </div>
      </div>

      <div className="result-box" id="storage-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter your drive size and used space from your console storage
            settings, plus the install size shown on the store page. The
            reserve is spare room you want left over for updates and saves.
            Your numbers are saved in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">
            {result.error}
          </p>
        )}
        {result.freeNow !== undefined && !result.error && (
          <>
            <p>
              You have <strong>{fmt(result.freeNow)} GB</strong> free now.{" "}
              {result.fits ? (
                <>
                  After this install you would have{" "}
                  <strong>{fmt(result.freeAfter)} GB</strong> free, and the
                  drive would be about{" "}
                  <strong>{fmt(result.percentUsedAfter)}% full</strong>.
                </>
              ) : (
                <>
                  This install does <strong>not fit</strong>: you are short by{" "}
                  <strong>{fmt(result.shortBy)} GB</strong>. Delete or move
                  at least that much, plus a little extra for updates.
                </>
              )}
            </p>
            {result.fits && !result.keepsReserve && (
              <p>
                It fits, but it would eat into your {fmt(result.reserveGb)} GB
                reserve. Consider freeing some space so future updates and
                saves still have room.
              </p>
            )}
            {result.fits && result.keepsReserve && (
              <p>
                Good news: it fits and still keeps your{" "}
                {fmt(result.reserveGb)} GB reserve untouched.
              </p>
            )}
            <p className="muted">
              Console system files already count inside the used space shown
              in settings, and update downloads can temporarily need extra
              room. Treat this as a planning estimate, not a guarantee.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={result.freeNow === undefined || Boolean(result.error)}
          aria-label="Copy storage plan result"
          onClick={() =>
            copyResult(
              result.fits
                ? `Storage plan: ${fmt(result.freeNow)} GB free now; after the install ${fmt(result.freeAfter)} GB free (drive about ${fmt(result.percentUsedAfter)}% full), ${result.keepsReserve ? `keeping the ${fmt(result.reserveGb)} GB reserve` : `eating into the ${fmt(result.reserveGb)} GB reserve`}.`
                : `Storage plan: ${fmt(result.freeNow)} GB free now; this install does not fit — short by ${fmt(result.shortBy)} GB.`
            )
          }
        >
          Copy result
        </button>
        <button type="button" className="btn btn-ghost" onClick={reset}>
          Reset
        </button>
        <span aria-live="polite">{copyMessage}</span>
      </div>
    </div>
  );
}
