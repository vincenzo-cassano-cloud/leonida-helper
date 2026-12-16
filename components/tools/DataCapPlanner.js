"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-data-cap-planner";

function fmt(n, digits = 1) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function DataCapPlanner() {
  const [allowance, setAllowance] = useState("500");
  const [used, setUsed] = useState("180");
  const [download, setDownload] = useState("120");
  const [reserve, setReserve] = useState("40");
  const [household, setHousehold] = useState("80");
  const [loaded, setLoaded] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      if (saved) {
        if (typeof saved.allowance === "string") setAllowance(saved.allowance);
        if (typeof saved.used === "string") setUsed(saved.used);
        if (typeof saved.download === "string") setDownload(saved.download);
        if (typeof saved.reserve === "string") setReserve(saved.reserve);
        if (typeof saved.household === "string") setHousehold(saved.household);
      }
    } catch {
      // Saved values are optional; ignore unreadable storage.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ allowance, used, download, reserve, household })
      );
    } catch {
      // Storage may be unavailable; the planner still works.
    }
  }, [loaded, allowance, used, download, reserve, household]);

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
    setAllowance("500");
    setUsed("180");
    setDownload("120");
    setReserve("40");
    setHousehold("80");
    setCopyMessage("");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Resetting the visible values still works without storage.
    }
  }

  const result = useMemo(() => {
    const fields = [allowance, used, download, reserve, household];
    if (fields.some((value) => value.trim() === "")) {
      return { empty: true };
    }
    const [cap, alreadyUsed, game, updates, rest] = fields.map(Number);
    if (![cap, alreadyUsed, game, updates, rest].every(Number.isFinite)) {
      return { error: "Please enter numbers only, in gigabytes (GB)." };
    }
    if (cap <= 0 || cap > 100000) {
      return {
        error:
          "Monthly allowance looks off — enter your plan's cap in GB, for example 500. Check your provider's app or bill if you are not sure.",
      };
    }
    if (alreadyUsed < 0 || game < 0 || updates < 0 || rest < 0) {
      return { error: "None of these figures can be negative. Use 0 where something does not apply." };
    }
    if (alreadyUsed > cap) {
      return {
        error:
          "Already-used data is bigger than the whole allowance. Check both figures — you may already be over your cap, or a number is in MB instead of GB.",
      };
    }
    if (game > 2000 || updates > 2000 || rest > 100000) {
      return {
        error:
          "One figure looks far too large for GB. A big game download is usually tens to a few hundred GB — check for an extra zero.",
      };
    }

    const remainingBefore = cap - alreadyUsed;
    const planned = game + updates + rest;
    const leftAfter = remainingBefore - planned;
    const gameShare = cap > 0 ? ((game + updates) / cap) * 100 : 0;
    const fits = leftAfter >= 0;

    let verdict;
    if (fits && leftAfter >= cap * 0.1) {
      verdict =
        "This fits with room to spare. Download when it suits you, and still keep an eye on usage mid-download in case another device starts updating.";
    } else if (fits) {
      verdict =
        "This fits, but only just. Pause other downloads and automatic updates, and check your usage partway through rather than at the end.";
    } else {
      verdict =
        "This does not fit your remaining allowance. Waiting for your reset date, a physical copy, or a sensibly priced data top-up would each beat an overage bill.";
    }

    return { remainingBefore, planned, leftAfter, gameShare, fits, verdict };
  }, [allowance, used, download, reserve, household]);

  const fields = [
    ["dc-allowance", "Monthly allowance (GB)", allowance, setAllowance, "e.g. 500"],
    ["dc-used", "Already used this month (GB)", used, setUsed, "e.g. 180"],
    ["dc-download", "Game download size (GB)", download, setDownload, "e.g. 120"],
    ["dc-reserve", "Reserve for updates (GB)", reserve, setReserve, "e.g. 40"],
    ["dc-household", "Rest of household until reset (GB)", household, setHousehold, "e.g. 80"],
  ];

  return (
    <div className="tool-panel">
      <div className="field-row">
        {fields.map(([id, label, value, setter, placeholder]) => (
          <div className="field" key={id}>
            <label htmlFor={id}>{label}</label>
            <input
              id={id}
              type="number"
              min="0"
              step="1"
              inputMode="decimal"
              placeholder={placeholder}
              aria-invalid={Boolean(result.error)}
              aria-describedby={result.error ? "dc-result" : undefined}
              value={value}
              onChange={(e) => setter(e.target.value)}
            />
          </div>
        ))}
      </div>

      <div className="result-box" id="dc-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter your monthly allowance, what you have already used, the
            download size from the store listing, a reserve for updates, and
            what the rest of the household needs until your reset date. Your
            numbers are saved in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">
            {result.error}
          </p>
        )}
        {result.planned !== undefined && !result.error && (
          <>
            <p>
              You have <strong>{fmt(result.remainingBefore)} GB</strong> left
              this month. The download, update reserve and household use add
              up to <strong>{fmt(result.planned)} GB</strong>, which would
              leave{" "}
              <strong>
                {result.fits
                  ? `${fmt(result.leftAfter)} GB spare`
                  : `${fmt(Math.abs(result.leftAfter))} GB over your allowance`}
              </strong>
              . The game and its updates alone take about{" "}
              <strong>{fmt(result.gameShare, 0)}%</strong> of your monthly cap.
            </p>
            <p className="muted">{result.verdict}</p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={result.planned === undefined || Boolean(result.error)}
          aria-label="Copy data cap plan result"
          onClick={() =>
            copyResult(
              `Data cap plan: ${fmt(result.remainingBefore)} GB left this month, planned use ${fmt(result.planned)} GB, ${
                result.fits
                  ? `${fmt(result.leftAfter)} GB spare`
                  : `${fmt(Math.abs(result.leftAfter))} GB over the allowance`
              }. Game plus updates take about ${fmt(result.gameShare, 0)}% of the monthly cap.`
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
