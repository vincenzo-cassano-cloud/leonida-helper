"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-streaming-bitrate";
const DEFAULTS = { resolution: "1080p", fps: "60", content: "action" };

// Common starting-point ranges in Mbps for 30 fps, before the frame-rate
// adjustment. These are widely used encoder starting points, not promises
// from any platform — caps and recommendations vary and change.
const BASE_RANGES = {
  "720p": { calm: [2, 3.5], action: [3.5, 5], fast: [5, 7] },
  "1080p": { calm: [4, 6], action: [6, 8], fast: [8, 10] },
  "1440p": { calm: [8, 11], action: [11, 15], fast: [15, 20] },
  "4K": { calm: [15, 22], action: [22, 30], fast: [30, 40] },
};

function fmt(n, digits = 0) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function roundHalf(n) {
  return Math.round(n * 2) / 2;
}

export default function StreamingBitrate() {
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
          if (!BASE_RANGES[next.resolution]) next.resolution = "1080p";
          if (next.fps !== "30" && next.fps !== "60") next.fps = "60";
          if (!["calm", "action", "fast"].includes(next.content)) {
            next.content = "action";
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
    const { resolution, fps, content } = values;
    if (!BASE_RANGES[resolution] || !BASE_RANGES[resolution][content]) {
      return { error: "Pick a resolution and content type from the lists and we'll work out a starting range." };
    }
    const fpsNumber = Number(fps);
    if (fpsNumber !== 30 && fpsNumber !== 60) {
      return { error: "Choose 30 or 60 frames per second — those are the two rates most streaming setups use." };
    }
    // 60 fps needs roughly half as much again as 30 fps for the same
    // per-frame quality; doubling would be wasteful.
    const factor = fpsNumber === 60 ? 1.5 : 1;
    const [baseLow, baseHigh] = BASE_RANGES[resolution][content];
    const low = roundHalf(baseLow * factor);
    const high = roundHalf(baseHigh * factor);
    // Keep about 30% of upload spare for the rest of the house and for
    // the wobble every home connection has.
    const uploadLow = roundHalf(low * 1.3);
    const uploadHigh = roundHalf(high * 1.3);
    // Mbps to GB per hour: megabits x 3,600 seconds / 8 / 1,000.
    const gbLow = low * 0.45;
    const gbHigh = high * 0.45;

    return { resolution, fpsNumber, low, high, uploadLow, uploadHigh, gbLow, gbHigh };
  }, [values]);

  const hasResult = result.low !== undefined;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="sb-resolution">Stream resolution</label>
          <select id="sb-resolution" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "sb-result" : undefined} value={values.resolution} onChange={set("resolution")}>
            <option value="720p">720p (1,280 × 720)</option>
            <option value="1080p">1080p (1,920 × 1,080)</option>
            <option value="1440p">1440p (2,560 × 1,440)</option>
            <option value="4K">4K (3,840 × 2,160)</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="sb-fps">Frame rate</label>
          <select id="sb-fps" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "sb-result" : undefined} value={values.fps} onChange={set("fps")}>
            <option value="30">30 fps</option>
            <option value="60">60 fps</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="sb-content">Content type</label>
          <select id="sb-content" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "sb-result" : undefined} value={values.content} onChange={set("content")}>
            <option value="calm">Calm — menus, slow scenes, talking</option>
            <option value="action">Action — typical gameplay</option>
            <option value="fast">Fast — racing, shooters, lots of motion</option>
          </select>
        </div>
      </div>

      <div className="result-box" id="sb-result" aria-live="polite">
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              For {result.resolution} at {result.fpsNumber} fps, a sensible
              starting range is{" "}
              <strong>
                {fmt(result.low, 1)}–{fmt(result.high, 1)} Mbps
              </strong>{" "}
              of video bitrate. With sensible headroom, you'll want roughly{" "}
              <strong>
                {fmt(result.uploadLow, 1)}–{fmt(result.uploadHigh, 1)} Mbps
              </strong>{" "}
              of steady upload speed, and an hour of streaming will move
              about{" "}
              <strong>
                {fmt(result.gbLow, 1)}–{fmt(result.gbHigh, 1)} GB
              </strong>
              .
            </p>
            <p className="muted">
              Treat these as common starting-point estimates, not platform
              guarantees — every service sets its own caps and
              recommendations, and they change. If your platform's cap sits
              below the top of this range, stream at the cap or drop a
              resolution step rather than forcing it. Audio adds only a
              sliver on top, so it won't change the plan. Start mid-range,
              watch a busy scene back, and nudge from there.
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy streaming bitrate result"
          onClick={() =>
            copyResult(
              `Streaming bitrate estimate for ${result.resolution} at ${result.fpsNumber} fps: start around ${fmt(result.low, 1)}–${fmt(result.high, 1)} Mbps, allow ${fmt(result.uploadLow, 1)}–${fmt(result.uploadHigh, 1)} Mbps upload, about ${fmt(result.gbLow, 1)}–${fmt(result.gbHigh, 1)} GB per hour. Starting-point estimate only; check your platform's caps.`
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
