"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-chair-desk-ergonomics";
const DEFAULTS = { popliteal: "45", height: "", desk: "74", unit: "cm" };

function fmt(n, digits = 0) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function ChairDeskErgonomics() {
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
          if (next.unit !== "cm" && next.unit !== "in") next.unit = "cm";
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
    const { popliteal, height, desk, unit } = values;
    if (popliteal.trim() === "" && height.trim() === "") {
      return { empty: true };
    }
    const toCm = (n) => (unit === "in" ? n * 2.54 : n);
    const fromCm = (cm) => (unit === "in" ? cm / 2.54 : cm);

    let poplitealCm = null;
    let heightCm = null;
    let estimated = false;
    if (popliteal.trim() !== "") {
      const parsed = Number(popliteal);
      if (!Number.isFinite(parsed)) {
        return { error: "Please enter numbers only for popliteal height." };
      }
      poplitealCm = toCm(parsed);
      if (poplitealCm < 25 || poplitealCm > 65) {
        return {
          error:
            "Popliteal height is the distance from the floor to the crease behind your knee while sitting with feet flat — for most adults that is roughly 35 to 55 cm. Check the measurement and the unit, then try again.",
        };
      }
    }
    if (height.trim() !== "") {
      const parsed = Number(height);
      if (!Number.isFinite(parsed)) {
        return { error: "Please enter numbers only for your height." };
      }
      heightCm = toCm(parsed);
      if (heightCm < 120 || heightCm > 220) {
        return {
          error:
            "Your height should be your full standing height — enter a value from 120 to 220 cm (about 47 to 87 inches), or clear it and use the popliteal measurement instead.",
        };
      }
    }
    if (poplitealCm === null) {
      // Popliteal height averages roughly a quarter of standing height.
      poplitealCm = heightCm * 0.25;
      estimated = true;
    }
    const effectiveHeightCm = heightCm ?? poplitealCm / 0.25;
    // Sitting elbow height above the seat averages about 14% of height.
    const elbowAboveSeatCm = effectiveHeightCm * 0.14;

    const seatLowCm = poplitealCm - 2;
    const seatHighCm = poplitealCm + 2;
    const deskTargetCm = poplitealCm + elbowAboveSeatCm;
    const deskLowCm = deskTargetCm - 3;
    const deskHighCm = deskTargetCm + 3;
    const armrestLowCm = deskLowCm;
    const armrestHighCm = deskHighCm;

    let deskNote = null;
    if (desk.trim() !== "") {
      const parsedDesk = Number(desk);
      if (!Number.isFinite(parsedDesk)) {
        return { error: "Please enter numbers only for your current desk height." };
      }
      const deskCm = toCm(parsedDesk);
      if (deskCm < 40 || deskCm > 140) {
        return {
          error:
            "Desk height is measured from the floor to the desktop — most desks are between 65 and 80 cm. Check the measurement, or clear the box if you would rather skip the comparison.",
        };
      }
      const unitLabel = unit === "in" ? "in" : "cm";
      if (deskCm > deskHighCm) {
        const excess = fromCm(deskCm - deskTargetCm);
        deskNote = `Your current desk sits about ${fmt(excess)} ${unitLabel} above the comfortable target. Rather than shrugging your shoulders up to it all evening, raise the chair by roughly that much and put a footrest — or a sturdy box — under your feet so they stay supported; dangling feet swap shoulder ache for leg ache.`;
      } else if (deskCm < deskLowCm) {
        deskNote = `Your current desk sits below the comfortable range, which tends to round the shoulders and crowd the knees. Raising the desk on risers, or lowering the chair a touch if your knees still clear the underside, brings things back in line.`;
      } else {
        deskNote = `Your current desk already falls inside the comfortable range — no furniture Tetris required. Set the chair to the seat range above and you are most of the way there.`;
      }
    }

    return {
      seatLow: fromCm(seatLowCm),
      seatHigh: fromCm(seatHighCm),
      deskLow: fromCm(deskLowCm),
      deskHigh: fromCm(deskHighCm),
      armrestLow: fromCm(armrestLowCm),
      armrestHigh: fromCm(armrestHighCm),
      armrestAboveSeat: fromCm(elbowAboveSeatCm),
      estimated,
      deskNote,
      unitLabel: unit === "in" ? "in" : "cm",
    };
  }, [values]);

  const hasResult = result.seatLow !== undefined;
  const numberProps = {
    type: "number",
    min: "0",
    step: "1",
    inputMode: "decimal",
    "aria-invalid": Boolean(result.error),
    "aria-describedby": result.error ? "cde-result" : undefined,
  };

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="cde-popliteal">
            Popliteal height — floor to back of knee
          </label>
          <input id="cde-popliteal" {...numberProps} placeholder={values.unit === "in" ? "e.g. 18" : "e.g. 45"} value={values.popliteal} onChange={set("popliteal")} />
        </div>
        <div className="field">
          <label htmlFor="cde-height">
            Or your standing height (if unmeasured)
          </label>
          <input id="cde-height" {...numberProps} placeholder={values.unit === "in" ? "e.g. 69" : "e.g. 175"} value={values.height} onChange={set("height")} />
        </div>
        <div className="field">
          <label htmlFor="cde-desk">Current desk height (optional)</label>
          <input id="cde-desk" {...numberProps} placeholder={values.unit === "in" ? "e.g. 29" : "e.g. 74"} value={values.desk} onChange={set("desk")} />
        </div>
        <div className="field">
          <label htmlFor="cde-unit">Unit for all measurements</label>
          <select id="cde-unit" value={values.unit} onChange={set("unit")}>
            <option value="cm">Centimetres</option>
            <option value="in">Inches</option>
          </select>
        </div>
      </div>

      <div className="result-box" id="cde-result" aria-live="polite">
        {result.empty && (
          <p>
            Sit with your feet flat and measure from the floor to the crease
            behind your knee — that is popliteal height, and it is the
            measurement chair fitting actually runs on. No tape measure
            handy? Enter your standing height instead and we will estimate.
            Your numbers are saved in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              Aim for a seat height of about{" "}
              <strong>
                {fmt(result.seatLow)}–{fmt(result.seatHigh)} {result.unitLabel}
              </strong>{" "}
              (feet flat, knees near a right angle), a desk height of about{" "}
              <strong>
                {fmt(result.deskLow)}–{fmt(result.deskHigh)} {result.unitLabel}
              </strong>
              , and armrests around{" "}
              <strong>
                {fmt(result.armrestLow)}–{fmt(result.armrestHigh)}{" "}
                {result.unitLabel}
              </strong>{" "}
              above the floor — roughly {fmt(result.armrestAboveSeat)}{" "}
              {result.unitLabel} above the seat, where your elbows naturally
              rest.
            </p>
            <p className="muted">
              {result.estimated
                ? "Your popliteal height was estimated from standing height (it averages about a quarter of it), so treat these ranges as a starting point and nudge by feel. "
                : ""}
              {result.deskNote ? `${result.deskNote} ` : ""}
              This is comfort guidance for setting up a chair and desk, not
              medical advice — if pain sticks around whatever you adjust,
              that is a conversation for a professional, not a calculator.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy chair and desk ergonomics result"
          onClick={() =>
            copyResult(
              `Chair and desk setup: seat about ${fmt(result.seatLow)}–${fmt(result.seatHigh)} ${result.unitLabel}, desk about ${fmt(result.deskLow)}–${fmt(result.deskHigh)} ${result.unitLabel}, armrests about ${fmt(result.armrestLow)}–${fmt(result.armrestHigh)} ${result.unitLabel} above the floor.`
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
