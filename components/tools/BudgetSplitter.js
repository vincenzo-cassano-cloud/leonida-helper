"use client";

import { useMemo, useState } from "react";

const CATEGORIES = [
  { key: "needs", label: "Needs", hint: "Essentials you cannot play without" },
  { key: "upgrades", label: "Upgrades", hint: "Purchases that help you earn or progress" },
  { key: "style", label: "Style", hint: "Looks, fun and personal touches" },
  { key: "reserve", label: "Reserve", hint: "Emergency money you do not touch" },
];

function formatNumber(value) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function formatPercent(value) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value);
}

export default function BudgetSplitter() {
  const [total, setTotal] = useState("100000");
  const [percents, setPercents] = useState({
    needs: "40",
    upgrades: "30",
    style: "10",
    reserve: "20",
  });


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
    setTotal("100000");
    setPercents({ needs: "40", upgrades: "30", style: "10", reserve: "20" });
    setCopyMessage("");
  }

  const result = useMemo(() => {
    const percentValues = CATEGORIES.map((category) =>
      percents[category.key].trim() === ""
        ? NaN
        : Number(percents[category.key])
    );
    const percentTotal = percentValues.reduce(
      (sum, value) => sum + (Number.isFinite(value) ? value : 0),
      0
    );

    if (total.trim() === "") {
      return { empty: true, percentTotal };
    }
    const totalAmount = Number(total);
    if (!Number.isFinite(totalAmount) || percentValues.some((n) => !Number.isFinite(n))) {
      return {
        percentTotal,
        error: "Please enter numbers only in every box.",
      };
    }
    if (totalAmount <= 0) {
      return {
        percentTotal,
        error: "Enter a total amount above zero to split.",
      };
    }
    if (totalAmount > 1000000000000) {
      return {
        percentTotal,
        error:
          "That total is over one trillion. Try a smaller amount you actually plan to spend.",
      };
    }
    if (percentValues.some((n) => n < 0 || n > 100)) {
      return {
        percentTotal,
        error: "Each percentage must be between 0 and 100.",
      };
    }
    if (Math.abs(percentTotal - 100) > 0.01) {
      const difference = Math.abs(100 - percentTotal);
      return {
        percentTotal,
        error:
          percentTotal < 100
            ? `Your percentages add up to ${formatPercent(percentTotal)}%, so ${formatPercent(difference)}% is still unassigned. Add it to one of the categories.`
            : `Your percentages add up to ${formatPercent(percentTotal)}%, which is ${formatPercent(difference)}% too much. Reduce one of the categories.`,
      };
    }

    return {
      percentTotal,
      amounts: CATEGORIES.map((category, index) => ({
        ...category,
        percent: percentValues[index],
        amount: (totalAmount * percentValues[index]) / 100,
      })),
    };
  }, [total, percents]);

  return (
    <div className="tool-panel">
      <div className="field">
        <label htmlFor="budget-total">Total in-game money to split</label>
        <input
          id="budget-total"
          type="number"
          min="0"
          max="1000000000000"
          step="1"
          inputMode="numeric"
          placeholder="e.g. 100000"
          aria-invalid={Boolean(result.error)}
          aria-describedby={result.error ? "budget-result" : undefined}
          value={total}
          onChange={(e) => setTotal(e.target.value)}
        />
      </div>

      <div className="field-row">
        {CATEGORIES.map((category) => (
          <div className="field" key={category.key}>
            <label htmlFor={`budget-${category.key}`}>
              {category.label} (%)
            </label>
            <input
              id={`budget-${category.key}`}
              type="number"
              min="0"
              max="100"
              step="1"
              inputMode="decimal"
              placeholder="0–100"
              aria-invalid={Boolean(result.error)}
              aria-describedby={result.error ? "budget-result" : undefined}
              value={percents[category.key]}
              onChange={(e) =>
                setPercents((prev) => ({
                  ...prev,
                  [category.key]: e.target.value,
                }))
              }
            />
            <p className="muted">{category.hint}</p>
          </div>
        ))}
      </div>

      <div className="chip-row" aria-live="polite">
        <span className="chip">
          Percentages total: {formatPercent(result.percentTotal)}% of 100%
        </span>
      </div>

      <div className="result-box" id="budget-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter the amount you want to split above. The starting split —
            40% needs, 30% upgrades, 10% style and 20% reserve — is only a
            suggestion; change it to match your own priorities.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">
            {result.error}
          </p>
        )}
        {result.amounts && (
          <>
            {result.amounts.map((item) => (
              <div key={item.key} style={{ marginBottom: "14px" }}>
                <p style={{ margin: "0 0 6px" }}>
                  {item.label} ({formatPercent(item.percent)}%):{" "}
                  <strong>{formatNumber(item.amount)}</strong>
                </p>
                <div
                  className="progress-track"
                  role="progressbar"
                  aria-valuenow={item.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${item.label} share of budget`}
                >
                  <div
                    className="progress-fill"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
            <p className="muted">
              Amounts are rounded to whole numbers, so the four parts may
              differ from your total by a unit or two.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!result.amounts}
          aria-label="Copy budget split result"
          onClick={() =>
            copyResult(
              result.amounts
                .map(
                  (item) =>
                    `${item.label} (${formatPercent(item.percent)}%): ${formatNumber(item.amount)}`
                )
                .join("\n")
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
