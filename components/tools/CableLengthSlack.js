"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-cable-length-slack";
const DEFAULTS = { horizontal: "2", vertical: "1", bends: "2", slack: "15", unit: "m" };

function fmt(n, digits = 2) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function CableLengthSlack() {
  const [values, setValues] = useState(DEFAULTS);
  const [loaded, setLoaded] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved === "object") {
        setValues((current) => {
          const next = { ...current };
          for (const key of Object.keys(DEFAULTS)) {
            if (typeof saved[key] === "string") next[key] = saved[key];
          }
          if (next.unit !== "m" && next.unit !== "ft") next.unit = "m";
          return next;
        });
      }
    } catch {
      // Saved values are optional; ignore unreadable storage.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    } catch {
      // Storage may be unavailable; the calculator still works.
    }
  }, [loaded, values]);

  const set = (key) => (event) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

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
    setValues(DEFAULTS);
    setCopyMessage("");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Resetting the visible values still works without storage.
    }
  }

  const result = useMemo(() => {
    const { horizontal, vertical, bends, slack, unit } = values;
    if ([horizontal, vertical, bends, slack].some((v) => v.trim() === "")) {
      return { empty: true };
    }
    const h = Number(horizontal);
    const v = Number(vertical);
    const b = Number(bends);
    const s = Number(slack);
    if (![h, v, b, s].every(Number.isFinite)) {
      return { error: "Please enter numbers only in every box." };
    }
    if (h < 0 || v < 0 || (h === 0 && v === 0)) {
      return {
        error:
          "Measure the run in two parts: how far across, and how far up or down. At least one of them has to be more than zero — a cable to nowhere needs no calculator.",
      };
    }
    const maxRun = unit === "ft" ? 160 : 50;
    if (h > maxRun || v > maxRun) {
      return {
        error: `That is a very long home run. Check the unit — this calculator covers up to ${maxRun} ${unit} across or up. For longer HDMI runs, look at active or fibre cables and their makers' limits.`,
      };
    }
    if (!Number.isInteger(b) || b < 0 || b > 20) {
      return {
        error:
          "Count the corners the cable turns — round a door frame, down behind a unit, up to the TV. A whole number from 0 to 20 covers any sane room.",
      };
    }
    if (s < 0 || s > 50) {
      return {
        error:
          "Slack is the spare percentage you want left over. Somewhere between 5 and 25 percent suits most setups; 0 to 50 is allowed here.",
      };
    }
    // Each bend eats roughly 10 cm (about 4 inches) of usable run
    // once you keep the curve gentle instead of kinking the cable.
    const bendAllowance = unit === "ft" ? b * 0.33 : b * 0.1;
    const route = h + v;
    const withBends = route + bendAllowance;
    const needed = withBends * (1 + s / 100);
    // Common retail lengths to round up to.
    const retail =
      unit === "ft" ? [3, 6, 10, 15, 25, 35, 50] : [1, 1.5, 2, 3, 5, 7.5, 10, 15];
    const buy = retail.find((len) => len >= needed) || null;
    return { route, bendAllowance, needed, buy, slackPct: s, unitLabel: unit };
  }, [values]);

  const hasResult = result.needed !== undefined;
  const numberProps = {
    type: "number",
    min: "0",
    step: "any",
    inputMode: "decimal",
    "aria-invalid": Boolean(result.error),
    "aria-describedby": result.error ? "cls-result" : undefined,
  };

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="cls-horizontal">Distance across</label>
          <input id="cls-horizontal" {...numberProps} placeholder={values.unit === "ft" ? "e.g. 7" : "e.g. 2"} value={values.horizontal} onChange={set("horizontal")} />
        </div>
        <div className="field">
          <label htmlFor="cls-vertical">Distance up or down</label>
          <input id="cls-vertical" {...numberProps} placeholder={values.unit === "ft" ? "e.g. 3" : "e.g. 1"} value={values.vertical} onChange={set("vertical")} />
        </div>
        <div className="field">
          <label htmlFor="cls-bends">Corners the cable turns</label>
          <input id="cls-bends" {...numberProps} step="1" placeholder="e.g. 2" value={values.bends} onChange={set("bends")} />
        </div>
        <div className="field">
          <label htmlFor="cls-slack">Spare slack (%)</label>
          <input id="cls-slack" {...numberProps} step="1" placeholder="e.g. 15" value={values.slack} onChange={set("slack")} />
        </div>
        <div className="field">
          <label htmlFor="cls-unit">Unit</label>
          <select id="cls-unit" value={values.unit} onChange={set("unit")}>
            <option value="m">Metres</option>
            <option value="ft">Feet</option>
          </select>
        </div>
      </div>

      <div className="result-box" id="cls-result" aria-live="polite">
        {result.empty && (
          <p>
            Measure the path the cable will really take — across the room,
            then up or down to the port — and count the corners. A cable
            measured as a straight line is a cable that arrives too short.
            Your numbers are saved in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              Your route is about{" "}
              <strong>
                {fmt(result.route)} {result.unitLabel}
              </strong>
              , corners add roughly {fmt(result.bendAllowance)}{" "}
              {result.unitLabel}, and with {fmt(result.slackPct, 0)}% slack
              you need at least{" "}
              <strong>
                {fmt(result.needed)} {result.unitLabel}
              </strong>
              {result.buy
                ? ` — so buy the ${fmt(result.buy, result.buy % 1 === 0 ? 0 : 1)} ${result.unitLabel} cable, the next common size up.`
                : " — longer than common retail sizes, so look at active or fibre options and check the maker's stated limits."}
            </p>
            <p className="muted">
              Slack is not waste. It lets you pull the console out for
              cleaning, keeps ports free of sideways strain, and saves the
              whole run when furniture moves a hand&apos;s width. Too much
              spare coiled tightly behind a hot console is its own problem,
              though — loop it loosely and keep it out of the airflow.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy cable length result"
          onClick={() =>
            copyResult(
              `Cable run: route about ${fmt(result.route)} ${result.unitLabel}, need at least ${fmt(result.needed)} ${result.unitLabel} with ${fmt(result.slackPct, 0)}% slack${result.buy ? ` — buy the ${fmt(result.buy, result.buy % 1 === 0 ? 0 : 1)} ${result.unitLabel} cable` : ""}.`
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
