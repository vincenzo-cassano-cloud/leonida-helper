"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-hdmi-bandwidth";
const DEFAULTS = {
  resolution: "3840x2160",
  refresh: "60",
  chroma: "444",
  bitDepth: "10",
};

const RESOLUTIONS = {
  "1920x1080": { label: "1080p (1,920 × 1,080)", width: 1920, height: 1080 },
  "2560x1440": { label: "1440p (2,560 × 1,440)", width: 2560, height: 1440 },
  "3840x2160": { label: "4K (3,840 × 2,160)", width: 3840, height: 2160 },
  "7680x4320": { label: "8K (7,680 × 4,320)", width: 7680, height: 4320 },
};

// Headline total bandwidth for each HDMI generation, in Gbps.
const CABLES = [
  { name: "HDMI 1.4", capacity: 10.2 },
  { name: "HDMI 2.0", capacity: 18 },
  { name: "HDMI 2.1", capacity: 48 },
];

function fmt(n, digits = 0) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function HdmiBandwidth() {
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
          if (!RESOLUTIONS[next.resolution]) next.resolution = "3840x2160";
          if (!["30", "60", "120", "144", "240"].includes(next.refresh)) {
            next.refresh = "60";
          }
          if (!["444", "422", "420"].includes(next.chroma)) {
            next.chroma = "444";
          }
          if (!["8", "10", "12"].includes(next.bitDepth)) {
            next.bitDepth = "10";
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
    const { resolution, refresh, chroma, bitDepth } = values;
    const res = RESOLUTIONS[resolution];
    if (!res) {
      return { error: "Pick a resolution from the list — 1080p, 1440p, 4K or 8K." };
    }
    const hz = Number(refresh);
    if (![30, 60, 120, 144, 240].includes(hz)) {
      return { error: "Choose a refresh rate from the list, in hertz — 60 Hz is the usual console and TV starting point." };
    }
    if (!["444", "422", "420"].includes(chroma)) {
      return { error: "Choose a chroma subsampling option: 4:4:4 for full colour detail, or 4:2:2 / 4:2:0 to save bandwidth." };
    }
    const depth = Number(bitDepth);
    if (![8, 10, 12].includes(depth)) {
      return { error: "Bit depth is 8, 10 or 12 bits per colour channel — HDR setups usually want 10." };
    }

    // Bits carried per pixel: 4:4:4 sends all three channels for every
    // pixel, 4:2:2 shares colour across pairs, 4:2:0 across blocks of
    // four. The 1.2 factor is a rough allowance for blanking intervals
    // and encoding overhead, so treat the result as an estimate.
    const bitsPerPixel =
      chroma === "444" ? depth * 3 : chroma === "422" ? depth * 2 : depth * 1.5;
    const requiredGbps =
      (res.width * res.height * hz * bitsPerPixel * 1.2) / 1e9;

    const fitting = CABLES.find((cable) => requiredGbps <= cable.capacity);
    const tight =
      fitting && requiredGbps > fitting.capacity * 0.9;

    let verdict;
    if (!fitting) {
      verdict =
        "That combination needs more than even HDMI 2.1's headline 48 Gbps on this estimate, so something has to give: lower the refresh rate, step chroma down to 4:2:2 or 4:2:0, drop the bit depth, or use a display and source that support DSC compression, which squeezes the signal considerably.";
    } else if (tight) {
      verdict = `${fitting.name} should carry it on paper, but it's tight — close to that generation's limit, where cable quality, length and the exact ports on both ends start to matter. If you get dropouts or the picture falls back to a lower mode, a certified cable of the next class up (or shorter) is the first thing to try.`;
    } else {
      verdict = `${fitting.name} is the lowest cable class that comfortably covers this on our estimate. Remember both ends matter too — the port on the console or PC and the port on the TV or monitor each need to support the mode, not just the cable between them.`;
    }

    return { requiredGbps, bitsPerPixel, fitting, verdict, resLabel: res.label, hz };
  }, [values]);

  const hasResult = result.requiredGbps !== undefined;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="hdmi-resolution">Resolution</label>
          <select id="hdmi-resolution" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "hdmi-result" : undefined} value={values.resolution} onChange={set("resolution")}>
            {Object.entries(RESOLUTIONS).map(([value, res]) => (
              <option key={value} value={value}>
                {res.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="hdmi-refresh">Refresh rate</label>
          <select id="hdmi-refresh" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "hdmi-result" : undefined} value={values.refresh} onChange={set("refresh")}>
            <option value="30">30 Hz</option>
            <option value="60">60 Hz</option>
            <option value="120">120 Hz</option>
            <option value="144">144 Hz</option>
            <option value="240">240 Hz</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="hdmi-chroma">Chroma subsampling</label>
          <select id="hdmi-chroma" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "hdmi-result" : undefined} value={values.chroma} onChange={set("chroma")}>
            <option value="444">4:4:4 — full colour detail</option>
            <option value="422">4:2:2 — shared colour, saves bandwidth</option>
            <option value="420">4:2:0 — most sharing, least bandwidth</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="hdmi-depth">Bit depth</label>
          <select id="hdmi-depth" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "hdmi-result" : undefined} value={values.bitDepth} onChange={set("bitDepth")}>
            <option value="8">8-bit</option>
            <option value="10">10-bit (typical HDR)</option>
            <option value="12">12-bit</option>
          </select>
        </div>
      </div>

      <div className="result-box" id="hdmi-result" aria-live="polite">
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              {result.resLabel} at {result.hz} Hz needs roughly{" "}
              <strong>{fmt(result.requiredGbps, 1)} Gbps</strong> on this
              estimate ({fmt(result.bitsPerPixel, 1)} bits per pixel plus
              overhead). For comparison, HDMI 1.4 tops out around 10.2 Gbps,
              HDMI 2.0 around 18 Gbps and HDMI 2.1 around 48 Gbps — so{" "}
              <strong>
                {result.fitting
                  ? `you want ${result.fitting.name} or better`
                  : "no standard HDMI class covers it uncompressed"}
              </strong>
              .
            </p>
            <p className="muted">
              {result.verdict} This is an estimate: real timings, blanking
              and encoding vary, and DSC compression — where both devices
              support it — can carry modes that look impossible here.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy HDMI bandwidth result"
          onClick={() =>
            copyResult(
              `HDMI bandwidth estimate: ${result.resLabel} at ${result.hz} Hz needs roughly ${fmt(result.requiredGbps, 1)} Gbps (estimate with overhead). ${result.fitting ? `${result.fitting.name} or better should cover it.` : "No standard HDMI class covers it uncompressed; lower a setting or use DSC."}`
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
