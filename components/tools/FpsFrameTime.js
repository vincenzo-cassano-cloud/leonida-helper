"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-fps-frame-time";
const DEFAULTS = { fps: "60", refresh: "60" };

function fmt(n, digits = 2) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function FpsFrameTime() {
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
    const { fps, refresh } = values;
    if (fps.trim() === "") return { empty: true };
    const fpsN = Number(fps);
    const refreshN = Number(refresh);
    if (!Number.isFinite(fpsN)) {
      return { error: "Please enter your frame rate as a number, for example 60." };
    }
    if (fpsN <= 0 || fpsN > 1000) {
      return { error: "Frame rate should be above 0 and no more than 1,000 FPS. Enter the average your game or overlay reports." };
    }
    const frameMs = 1000 / fpsN;
    const refreshMs = 1000 / refreshN;
    const headroomFps = fpsN - refreshN;
    const headroomPct = (headroomFps / refreshN) * 100;
    let verdict;
    if (fpsN >= refreshN) {
      verdict =
        "Your frame rate meets or beats the display's refresh rate, so every refresh can show a fresh frame. Extra frames above the refresh rate are not displayed one-for-one on a fixed-refresh screen, though they can still reduce how old the shown frame is.";
    } else if (fpsN >= refreshN * 0.75) {
      verdict =
        "You are below the refresh rate but in the same neighbourhood. On a fixed-refresh display some refreshes will repeat a frame, which is where uneven motion comes from; variable refresh rate (VRR), if your screen and console support it, smooths exactly this gap.";
    } else {
      verdict =
        "You are well below the refresh rate, so the display often waits on the game rather than the other way round. A frame-rate cap near a level your system holds steadily usually feels smoother than a higher average that keeps dipping.";
    }
    return { fpsN, refreshN, frameMs, refreshMs, headroomFps, headroomPct, verdict };
  }, [values]);

  const hasResult = result.frameMs !== undefined;

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="fft-fps">Frame rate (FPS)</label>
          <input id="fft-fps" type="number" min="1" max="1000" step="1" inputMode="decimal" placeholder="e.g. 60" aria-invalid={Boolean(result.error)} aria-describedby={result.error ? "fft-result" : undefined} value={values.fps} onChange={set("fps")} />
        </div>
        <div className="field">
          <label htmlFor="fft-refresh">Display refresh rate</label>
          <select id="fft-refresh" value={values.refresh} onChange={set("refresh")}>
            <option value="30">30 Hz</option>
            <option value="60">60 Hz</option>
            <option value="90">90 Hz</option>
            <option value="120">120 Hz</option>
            <option value="144">144 Hz</option>
            <option value="240">240 Hz</option>
          </select>
        </div>
      </div>

      <div className="result-box" id="fft-result" aria-live="polite">
        {result.empty && (
          <p>
            Enter the frame rate your game reports and pick your
            display&apos;s refresh rate. Frame time is 1,000 ÷ FPS, in
            milliseconds. Your numbers are saved in your own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              At <strong>{fmt(result.fpsN, result.fpsN % 1 === 0 ? 0 : 1)} FPS</strong>,
              each frame takes about <strong>{fmt(result.frameMs)} ms</strong>.
              A {result.refreshN} Hz display refreshes every{" "}
              <strong>{fmt(result.refreshMs)} ms</strong>, so your headroom is{" "}
              <strong>
                {result.headroomFps >= 0 ? "+" : ""}
                {fmt(result.headroomFps, 0)} FPS ({result.headroomPct >= 0 ? "+" : ""}
                {fmt(result.headroomPct, 0)}%)
              </strong>.
            </p>
            <p className="muted">{result.verdict}</p>
          </>
        )}
      </div>

      <div className="table-scroll">
        <table>
          <caption className="muted">
            Frame-time budgets: the time available per frame at common
            refresh rates, and the frame rate needed to fill every refresh.
          </caption>
          <thead>
            <tr>
              <th scope="col">Refresh rate</th>
              <th scope="col">Time per refresh</th>
              <th scope="col">FPS to fill it</th>
            </tr>
          </thead>
          <tbody>
            {[30, 60, 120].map((hz) => (
              <tr key={hz}>
                <th scope="row">{hz} Hz</th>
                <td>{fmt(1000 / hz)} ms</td>
                <td>{hz} FPS</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy FPS and frame time result"
          onClick={() =>
            copyResult(
              `FPS and frame time: ${fmt(result.fpsN, 0)} FPS = ${fmt(result.frameMs)} ms per frame; ${result.refreshN} Hz display refreshes every ${fmt(result.refreshMs)} ms; headroom ${result.headroomFps >= 0 ? "+" : ""}${fmt(result.headroomFps, 0)} FPS.`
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
