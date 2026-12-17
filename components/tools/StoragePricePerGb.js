"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-storage-price-per-gb";
const DEFAULTS = {
  price1: "60",
  capacity1: "500",
  unit1: "GB",
  price2: "110",
  capacity2: "1",
  unit2: "TB",
  price3: "",
  capacity3: "",
  unit3: "GB",
};

function fmt(n, digits = 2) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function StoragePricePerGb() {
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
          for (const key of ["unit1", "unit2", "unit3"]) {
            if (next[key] !== "GB" && next[key] !== "TB") next[key] = "GB";
          }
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
    const entries = [1, 2, 3].map((n) => ({
      name: `Drive ${n}`,
      price: values[`price${n}`],
      capacity: values[`capacity${n}`],
      unit: values[`unit${n}`],
    }));
    const [first, second, third] = entries;
    if (
      first.price.trim() === "" &&
      first.capacity.trim() === "" &&
      second.price.trim() === "" &&
      second.capacity.trim() === ""
    ) {
      return { empty: true };
    }
    if (
      first.price.trim() === "" ||
      first.capacity.trim() === "" ||
      second.price.trim() === "" ||
      second.capacity.trim() === ""
    ) {
      return {
        error:
          "Drive 1 and Drive 2 each need a price and a capacity — that pair is the comparison. Drive 3 is the optional extra.",
      };
    }
    const hasThird = third.price.trim() !== "" || third.capacity.trim() !== "";
    if (hasThird && (third.price.trim() === "" || third.capacity.trim() === "")) {
      return {
        error:
          "Drive 3 is optional, but if you start it, it needs both a price and a capacity — or clear both Drive 3 boxes.",
      };
    }

    const drives = [];
    for (const entry of hasThird ? entries : entries.slice(0, 2)) {
      const price = Number(entry.price);
      const capacity = Number(entry.capacity);
      if (![price, capacity].every(Number.isFinite)) {
        return { error: `Please enter numbers only for ${entry.name}.` };
      }
      if (price <= 0 || price > 1000000) {
        return {
          error: `${entry.name}'s price looks off — enter the full price you would pay, above zero, in the same currency for every drive.`,
        };
      }
      // Drives are marketed decimally: 1 TB = 1,000 GB on the box.
      const gb = entry.unit === "TB" ? capacity * 1000 : capacity;
      if (gb < 1 || gb > 200000) {
        return {
          error: `${entry.name}'s capacity looks off — enter the size printed on the box and pick GB or TB to match, so 500 GB or 1 TB, not 500 TB.`,
        };
      }
      drives.push({
        name: entry.name,
        price,
        gb,
        perGb: price / gb,
        perTb: (price / gb) * 1000,
      });
    }

    const best = drives.reduce((winner, drive) =>
      drive.perGb < winner.perGb ? drive : winner
    );
    const worst = drives.reduce((loser, drive) =>
      drive.perGb > loser.perGb ? drive : loser
    );
    const spreadPct = ((worst.perGb - best.perGb) / best.perGb) * 100;
    for (const drive of drives) {
      drive.vsBestPct = ((drive.perGb - best.perGb) / best.perGb) * 100;
    }

    let verdict;
    if (spreadPct < 1) {
      verdict = `Honestly, there is nothing in it — the gap between best and worst is under 1%, so choose on speed, warranty or brand instead of price per gigabyte.`;
    } else {
      verdict = `${best.name} is the best value, and ${worst.name} costs ${fmt(spreadPct, 1)}% more for every gigabyte. That said, cheapest per gigabyte is not always the right buy: a slower drive you fill once is fine for a library, but the drive your games actually run from earns its keep with speed, not just size.`;
    }

    return { drives, best, verdict };
  }, [values]);

  const hasResult = result.drives !== undefined;
  const numberProps = {
    type: "number",
    min: "0",
    step: "any",
    inputMode: "decimal",
    "aria-invalid": Boolean(result.error),
    "aria-describedby": result.error ? "spg-result" : undefined,
  };

  const driveFields = (n, optional) => (
    <>
      <div className="field">
        <label htmlFor={`spg-price${n}`}>
          Drive {n} price{optional ? " (optional)" : ""}
        </label>
        <input id={`spg-price${n}`} {...numberProps} placeholder={optional ? "Optional" : "e.g. 60"} value={values[`price${n}`]} onChange={set(`price${n}`)} />
      </div>
      <div className="field">
        <label htmlFor={`spg-capacity${n}`}>
          Drive {n} capacity{optional ? " (optional)" : ""}
        </label>
        <input id={`spg-capacity${n}`} {...numberProps} placeholder={optional ? "Optional" : "e.g. 500"} value={values[`capacity${n}`]} onChange={set(`capacity${n}`)} />
      </div>
      <div className="field">
        <label htmlFor={`spg-unit${n}`}>Drive {n} capacity unit</label>
        <select id={`spg-unit${n}`} value={values[`unit${n}`]} onChange={set(`unit${n}`)}>
          <option value="GB">Gigabytes (GB)</option>
          <option value="TB">Terabytes (TB)</option>
        </select>
      </div>
    </>
  );

  return (
    <div className="tool-panel">
      <div className="field-row">
        {driveFields(1, false)}
        {driveFields(2, false)}
        {driveFields(3, true)}
      </div>

      <div className="result-box" id="spg-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter the price and capacity of two drives — a third if you are
            torn three ways. Keep every price in the same currency. The
            numbers already in the boxes are just editable examples, and
            your entries are saved in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            {result.drives.map((drive) => (
              <p key={drive.name}>
                <strong>{drive.name}</strong> ({fmt(drive.gb, 0)} GB for{" "}
                {fmt(drive.price)}):{" "}
                <strong>{fmt(drive.perGb, 4)} per GB</strong>, or{" "}
                {fmt(drive.perTb)} per TB
                {drive.name === result.best.name
                  ? " — the best value here."
                  : ` — ${fmt(drive.vsBestPct, 1)}% more per GB than ${result.best.name}.`}
              </p>
            ))}
            <p className="muted">
              {result.verdict} Capacities use the decimal sizes printed on
              the box, where 1 TB counts as 1,000 GB.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy storage price per GB result"
          onClick={() =>
            copyResult(
              `Storage price per GB: ${result.drives
                .map(
                  (drive) =>
                    `${drive.name} ${fmt(drive.perGb, 4)} per GB (${fmt(drive.perTb)} per TB)`
                )
                .join("; ")}. Best value: ${result.best.name}.`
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
