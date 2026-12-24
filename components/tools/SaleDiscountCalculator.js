"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-sale-discount-calculator";
const DEFAULTS = { item: "Game", price: "", discount: "50", coupon: "0", delivery: "0" };

function money(value) {
  return value.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function SaleDiscountCalculator() {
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
    const { item, price, discount, coupon, delivery } = values;
    if (price.trim() === "" || discount.trim() === "") return { empty: true };
    const original = Number(price);
    const saleOff = Number(discount);
    const couponOff = coupon.trim() === "" ? 0 : Number(coupon);
    const deliveryCost = delivery.trim() === "" ? 0 : Number(delivery);
    if (!Number.isFinite(original) || original <= 0 || original > 1000000) {
      return { error: "Enter the original price, as a number above zero — the figure before any discount is applied." };
    }
    if (!Number.isFinite(saleOff) || saleOff < 0 || saleOff > 100) {
      return { error: "Sale discount should be a percentage from 0 to 100. For a price drop with no percentage shown, work out the percentage first." };
    }
    if (!Number.isFinite(couponOff) || couponOff < 0 || couponOff > 100) {
      return { error: "Extra coupon should be a percentage from 0 to 100. Leave it at zero if there is no second discount." };
    }
    if (!Number.isFinite(deliveryCost) || deliveryCost < 0 || deliveryCost > 100000) {
      return { error: "Delivery should be zero or more, in the same currency as the price. Leave it at zero for digital purchases." };
    }
    // Stacked percentages multiply: 50% then 10% leaves 45% to pay.
    const afterSale = original * (1 - saleOff / 100);
    const afterCoupon = afterSale * (1 - couponOff / 100);
    const finalPrice = afterCoupon + deliveryCost;
    const saved = original - afterCoupon;
    const effectiveOff = original > 0 ? (saved / original) * 100 : 0;
    return {
      item: item.trim() || "Item",
      original, afterSale, finalPrice, saved, effectiveOff,
      hasCoupon: couponOff > 0,
      hasDelivery: deliveryCost > 0,
    };
  }, [values]);

  const hasResult = result.finalPrice !== undefined;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="sdc-item">Item name</label>
          <input id="sdc-item" type="text" placeholder="e.g. Game" value={values.item} onChange={set("item")} />
        </div>
        <div className="field">
          <label htmlFor="sdc-price">Original price</label>
          <input id="sdc-price" type="number" min="0" step="any" inputMode="decimal" placeholder="e.g. 79.99" value={values.price} onChange={set("price")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "sdc-result" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="sdc-discount">Sale discount (%)</label>
          <input id="sdc-discount" type="number" min="0" max="100" step="any" inputMode="decimal" placeholder="e.g. 50" value={values.discount} onChange={set("discount")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "sdc-result" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="sdc-coupon">Extra coupon (%)</label>
          <input id="sdc-coupon" type="number" min="0" max="100" step="any" inputMode="decimal" placeholder="e.g. 10" value={values.coupon} onChange={set("coupon")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "sdc-result" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="sdc-delivery">Delivery cost</label>
          <input id="sdc-delivery" type="number" min="0" step="any" inputMode="decimal" placeholder="e.g. 4.99" value={values.delivery} onChange={set("delivery")} aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "sdc-result" : undefined} />
        </div>
      </div>

      <div className="result-box" id="sdc-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter the original price and the sale discount. Add a coupon
            percentage or delivery cost if they apply, and you will see
            the true final price and the real saving. Your numbers stay
            in your own browser.
          </p>
        )}
        {result.error && <p className="field-error" role="alert">{result.error}</p>}
        {hasResult && (
          <>
            <p>
              Your <strong>{result.item}</strong> comes to{" "}
              <strong>{money(result.finalPrice)}</strong>
              {result.hasDelivery ? " including delivery" : ""} — a saving
              of <strong>{money(result.saved)}</strong> on the original{" "}
              {money(result.original)}, which is{" "}
              <strong>{result.effectiveOff.toFixed(1)}% off</strong> in
              whatever currency you entered.
            </p>
            <p className="muted">
              {result.hasCoupon
                ? "Stacked discounts multiply rather than add, so the combined saving is a little less than the two percentages suggest. "
                : ""}
              Compare this final figure with the price you wrote down
              before the sale, not with the crossed-out price in the
              banner — that is the comparison that tells you whether the
              deal is real.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy sale discount result"
          onClick={() =>
            copyResult(
              `${result.item}: final price ${money(result.finalPrice)}, saving ${money(result.saved)} (${result.effectiveOff.toFixed(1)}% off ${money(result.original)}).`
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
