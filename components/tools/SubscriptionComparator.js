"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-subscription-comparator";
const DEFAULTS = {
  currency: "",
  aMonthly: "10",
  aAnnual: "100",
  bMonthly: "12",
  bAnnual: "120",
  cMonthly: "",
  cAnnual: "",
};

function fmt(n, digits = 2) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function SubscriptionComparator() {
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
    const { currency, aMonthly, aAnnual, bMonthly, bAnnual, cMonthly, cAnnual } =
      values;
    if (
      aMonthly.trim() === "" &&
      aAnnual.trim() === "" &&
      bMonthly.trim() === "" &&
      bAnnual.trim() === ""
    ) {
      return { empty: true };
    }
    if (
      aMonthly.trim() === "" ||
      aAnnual.trim() === "" ||
      bMonthly.trim() === "" ||
      bAnnual.trim() === ""
    ) {
      return {
        error:
          "Plan A and Plan B each need both a monthly price and an annual price so the two billing options can be compared fairly.",
      };
    }
    const hasC = cMonthly.trim() !== "" || cAnnual.trim() !== "";
    if (hasC && (cMonthly.trim() === "" || cAnnual.trim() === "")) {
      return {
        error:
          "Plan C is optional, but if you start it, it needs both a monthly and an annual price — or clear both Plan C boxes to compare just A and B.",
      };
    }
    if (currency.trim().length > 8) {
      return {
        error:
          "Keep the currency label short — a symbol or code like $, £ or Rs is plenty.",
      };
    }
    const raw = [
      { name: "Plan A", monthly: aMonthly, annual: aAnnual },
      { name: "Plan B", monthly: bMonthly, annual: bAnnual },
    ];
    if (hasC) raw.push({ name: "Plan C", monthly: cMonthly, annual: cAnnual });

    const plans = [];
    for (const plan of raw) {
      const monthly = Number(plan.monthly);
      const annual = Number(plan.annual);
      if (![monthly, annual].every(Number.isFinite)) {
        return { error: `Please enter numbers only for ${plan.name}'s prices.` };
      }
      if (monthly <= 0 || annual <= 0 || monthly > 100000 || annual > 1000000) {
        return {
          error: `${plan.name}'s prices look off — enter the price you would actually be charged each month, and the full price for a year, both above zero.`,
        };
      }
      const monthlyYearly = monthly * 12;
      plans.push({
        name: plan.name,
        monthly,
        annual,
        monthlyYearly,
        saving: monthlyYearly - annual,
        savingPct: ((monthlyYearly - annual) / monthlyYearly) * 100,
        breakEven: annual / monthly,
        bestYearly: Math.min(monthlyYearly, annual),
        bestBilling: annual <= monthlyYearly ? "annual" : "monthly",
      });
    }

    const cheapest = plans.reduce((best, plan) =>
      plan.bestYearly < best.bestYearly ? plan : best
    );
    const label = currency.trim();
    const money = (n) => (label ? `${label} ${fmt(n)}` : fmt(n));

    let verdict;
    if (cheapest.saving > 0) {
      verdict = `${cheapest.name} paid annually is the cheapest way through the year at ${money(cheapest.annual)}. It beats paying ${cheapest.name} monthly by ${money(cheapest.saving)} over twelve months — but only if you actually stay subscribed past the break-even point of about ${fmt(cheapest.breakEven, 1)} months. Cancel before then and monthly billing would have cost you less.`;
    } else if (cheapest.saving < 0) {
      verdict = `${cheapest.name} paid monthly is the cheapest route at ${money(cheapest.monthlyYearly)} over a year. Its annual price is actually higher than twelve monthly payments, which does happen — annual is not automatically the bargain it is dressed up as.`;
    } else {
      verdict = `${cheapest.name} costs the same either way over a year, so monthly billing wins on flexibility: you can cancel whenever you like without having prepaid.`;
    }

    return { plans, cheapest, verdict, money };
  }, [values]);

  const hasResult = result.plans !== undefined;
  const fieldProps = {
    type: "number",
    min: "0",
    step: "0.01",
    inputMode: "decimal",
    "aria-invalid": Boolean(result.error),
    "aria-describedby": result.error ? "sc-result" : undefined,
  };

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="sc-currency">Currency label (optional)</label>
          <input id="sc-currency" type="text" maxLength="8" placeholder="e.g. $, £, Rs" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "sc-result" : undefined} value={values.currency} onChange={set("currency")} />
        </div>
        <div className="field">
          <label htmlFor="sc-a-monthly">Plan A — monthly price</label>
          <input id="sc-a-monthly" {...fieldProps} placeholder="e.g. 10" value={values.aMonthly} onChange={set("aMonthly")} />
        </div>
        <div className="field">
          <label htmlFor="sc-a-annual">Plan A — annual price</label>
          <input id="sc-a-annual" {...fieldProps} placeholder="e.g. 100" value={values.aAnnual} onChange={set("aAnnual")} />
        </div>
        <div className="field">
          <label htmlFor="sc-b-monthly">Plan B — monthly price</label>
          <input id="sc-b-monthly" {...fieldProps} placeholder="e.g. 12" value={values.bMonthly} onChange={set("bMonthly")} />
        </div>
        <div className="field">
          <label htmlFor="sc-b-annual">Plan B — annual price</label>
          <input id="sc-b-annual" {...fieldProps} placeholder="e.g. 120" value={values.bAnnual} onChange={set("bAnnual")} />
        </div>
        <div className="field">
          <label htmlFor="sc-c-monthly">Plan C — monthly price (optional)</label>
          <input id="sc-c-monthly" {...fieldProps} placeholder="Optional" value={values.cMonthly} onChange={set("cMonthly")} />
        </div>
        <div className="field">
          <label htmlFor="sc-c-annual">Plan C — annual price (optional)</label>
          <input id="sc-c-annual" {...fieldProps} placeholder="Optional" value={values.cAnnual} onChange={set("cAnnual")} />
        </div>
      </div>

      <div className="result-box" id="sc-result" aria-live="polite">
        {result.empty && (
          <p>
            Type the monthly and annual prices for the plans you are weighing
            up — the numbers already in the boxes are just editable examples,
            not real prices. Your entries are saved in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            {result.plans.map((plan) => (
              <p key={plan.name}>
                <strong>{plan.name}:</strong> paying monthly costs{" "}
                <strong>{result.money(plan.monthlyYearly)}</strong> over a
                year; paying annually costs{" "}
                <strong>{result.money(plan.annual)}</strong>.{" "}
                {plan.saving > 0
                  ? `Annual billing saves ${result.money(plan.saving)} (${fmt(plan.savingPct, 1)}%), and breaks even after about ${fmt(plan.breakEven, 1)} months.`
                  : plan.saving < 0
                    ? `Annual billing costs ${result.money(Math.abs(plan.saving))} more than monthly here, so there is no saving to break even on.`
                    : "Both routes cost exactly the same over a year."}
              </p>
            ))}
            <p className="muted">{result.verdict}</p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy subscription comparison result"
          onClick={() =>
            copyResult(
              `Subscription comparison: ${result.plans
                .map(
                  (plan) =>
                    `${plan.name} ${result.money(plan.monthlyYearly)}/year monthly vs ${result.money(plan.annual)}/year annual (break-even ${fmt(plan.breakEven, 1)} months)`
                )
                .join("; ")}. Cheapest: ${result.cheapest.name} paid ${result.cheapest.bestBilling} at ${result.money(result.cheapest.bestYearly)} a year.`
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
