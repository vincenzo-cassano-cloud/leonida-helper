"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "leonida-hq-input-lag-budget";
const DEFAULTS = { display: "10", controller: "5", ping: "", fps: "60" };

function fmt(n, digits = 0) {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export default function InputLagBudget() {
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
          if (!["30", "60", "120"].includes(next.fps)) next.fps = "60";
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
    const { display, controller, ping, fps } = values;
    if (display.trim() === "" && controller.trim() === "") {
      return { empty: true };
    }
    if (display.trim() === "" || controller.trim() === "") {
      return {
        error:
          "Display lag and controller delay are the core of the budget — enter both, even if one is just your best estimate. Ping is the optional extra.",
      };
    }
    const displayMs = Number(display);
    const controllerMs = Number(controller);
    const pingMs = ping.trim() === "" ? null : Number(ping);
    const fpsValue = Number(fps);
    if (
      ![displayMs, controllerMs, fpsValue].every(Number.isFinite) ||
      (pingMs !== null && !Number.isFinite(pingMs))
    ) {
      return { error: "Please enter numbers only, in milliseconds." };
    }
    if (displayMs < 0 || displayMs > 200) {
      return {
        error:
          "Display lag is the delay your TV or monitor adds before showing a frame — game mode usually brings it under about 20 ms, while picture processing can push it far higher. Enter a value from 0 to 200 ms.",
      };
    }
    if (controllerMs < 0 || controllerMs > 200) {
      return {
        error:
          "Controller delay covers the pad and its connection — wired is typically only a few milliseconds. Enter a value from 0 to 200 ms.",
      };
    }
    if (pingMs !== null && (pingMs < 0 || pingMs > 1000)) {
      return {
        error:
          "Ping is the round-trip time to the server in milliseconds, as shown in game or on a speed test. Enter a value from 0 to 1,000, or leave it blank for offline play.",
      };
    }

    const parts = [
      { label: "display lag", ms: displayMs },
      { label: "controller delay", ms: controllerMs },
    ];
    if (pingMs !== null) parts.push({ label: "network ping", ms: pingMs });

    const totalMs = parts.reduce((sum, part) => sum + part.ms, 0);
    const frameMs = 1000 / fpsValue;
    const frames = totalMs / frameMs;
    const biggest = parts.reduce((winner, part) =>
      part.ms > winner.ms ? part : winner
    );
    const biggestShare = totalMs > 0 ? (biggest.ms / totalMs) * 100 : 0;

    let verdict;
    if (totalMs < 20) {
      verdict =
        "That is a snappy budget — most players would struggle to feel delay this small, so if controls still feel off, look at deadzones and sensitivity before blaming lag.";
    } else if (totalMs < 40) {
      verdict =
        "That is a responsive setup for most games. Fine for story play and casual online matches alike; only the most timing-obsessed players would chase it lower.";
    } else if (totalMs < 70) {
      verdict =
        "That is in noticeable territory — aiming and driving can feel a touch floaty, especially in faster games. The biggest contributor above is where the easy win usually hides.";
    } else if (totalMs < 120) {
      verdict =
        "That will feel sluggish in anything fast-paced. Before spending money, check the free fixes: game mode on the TV, a wired controller connection, and a wired network cable if ping is the culprit.";
    } else {
      verdict =
        "That is a heavy delay to play through — inputs will visibly trail your hands. Work through the biggest contributor first; one fix there is worth more than shaving a millisecond everywhere else.";
    }

    return {
      totalMs,
      frames,
      frameMs,
      fpsValue,
      biggest,
      biggestShare,
      hasPing: pingMs !== null,
      verdict,
    };
  }, [values]);

  const hasResult = result.totalMs !== undefined;
  const numberProps = {
    type: "number",
    min: "0",
    step: "1",
    inputMode: "decimal",
    "aria-invalid": Boolean(result.error),
    "aria-describedby": result.error ? "ilb-result" : undefined,
  };

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="ilb-display">Display lag (ms)</label>
          <input id="ilb-display" {...numberProps} placeholder="e.g. 10" value={values.display} onChange={set("display")} />
        </div>
        <div className="field">
          <label htmlFor="ilb-controller">Controller delay (ms)</label>
          <input id="ilb-controller" {...numberProps} placeholder="e.g. 5" value={values.controller} onChange={set("controller")} />
        </div>
        <div className="field">
          <label htmlFor="ilb-ping">Network ping (ms, optional)</label>
          <input id="ilb-ping" {...numberProps} placeholder="Leave blank if offline" value={values.ping} onChange={set("ping")} />
        </div>
        <div className="field">
          <label htmlFor="ilb-fps">Frame rate</label>
          <select id="ilb-fps" value={values.fps} onChange={set("fps")}>
            <option value="30">30 fps</option>
            <option value="60">60 fps</option>
            <option value="120">120 fps</option>
          </select>
        </div>
      </div>

      <div className="result-box" id="ilb-result" aria-live="polite">
        {result.empty && (
          <p>
            Add your best estimates for display lag and controller delay,
            plus ping if you play online. The numbers already in the boxes
            are just editable examples, and your entries are saved in your
            own browser only.
          </p>
        )}
        {result.error && (
          <p className="field-error" role="alert">{result.error}</p>
        )}
        {hasResult && (
          <>
            <p>
              Your estimated total delay is{" "}
              <strong>{fmt(result.totalMs)} ms</strong> — about{" "}
              <strong>{fmt(result.frames, 1)} frames</strong> at{" "}
              {result.fpsValue} fps, where each frame lasts{" "}
              {fmt(result.frameMs, 1)} ms. The biggest contributor is{" "}
              <strong>{result.biggest.label}</strong> at{" "}
              {fmt(result.biggest.ms)} ms
              {result.totalMs > 0
                ? `, roughly ${fmt(result.biggestShare)}% of the whole budget.`
                : "."}
            </p>
            <p className="muted">
              {result.verdict} Be honest with yourself about the inputs,
              though: these are your estimates, not measurements, and
              manufacturer lag figures are often measured in the most
              flattering mode.
              {result.hasPing
                ? " Ping is a round trip, and games predict a lot of movement, so counting it in full overstates how delayed online play actually feels — treat that part as a rough ceiling."
                : ""}
            </p>
          </>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!hasResult}
          aria-label="Copy input lag budget result"
          onClick={() =>
            copyResult(
              `Input lag budget: about ${fmt(result.totalMs)} ms total, roughly ${fmt(result.frames, 1)} frames at ${result.fpsValue} fps. Biggest contributor: ${result.biggest.label} at ${fmt(result.biggest.ms)} ms.`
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
