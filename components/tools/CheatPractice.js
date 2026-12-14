"use client";

import { useEffect, useRef, useState } from "react";

const BUTTONS = ["Up", "Down", "Left", "Right", "X", "O", "Square", "Triangle", "L1", "R1", "L2", "R2"];
const KEY_MAP = {
  ArrowUp: "Up",
  ArrowDown: "Down",
  ArrowLeft: "Left",
  ArrowRight: "Right",
  x: "X",
  o: "O",
  s: "Square",
  t: "Triangle",
  q: "L1",
  e: "R1",
  a: "L2",
  d: "R2",
};

export default function CheatPractice() {
  const [sequence, setSequence] = useState([]);
  const [mode, setMode] = useState("build");
  const [pressed, setPressed] = useState([]);
  const startedAtRef = useRef(null);
  const [bestMs, setBestMs] = useState(null);
  const [message, setMessage] = useState(
    "First build your sequence: press the buttons below or use your keyboard."
  );
  const [flash, setFlash] = useState("");
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const sequenceRef = useRef(sequence);
  sequenceRef.current = sequence;
  const pressedRef = useRef(pressed);
  pressedRef.current = pressed;
  const flashTimerRef = useRef(null);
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


  function handleButton(button) {
    setFlash(button);
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => setFlash(""), 160);

    if (modeRef.current === "build") {
      if (sequenceRef.current.length >= 16) {
        setMessage("That sequence is too long. Keep it to 16 buttons at most.");
        return;
      }
      setSequence((prev) => [...prev, button]);
      setMessage(
        `Sequence so far: ${[...sequenceRef.current, button].join(" ")}. Add more, or start practice when you have at least 3 buttons.`
      );
      return;
    }

    // practice mode
    const target = sequenceRef.current;
    if (target.length === 0) return;
    const next = [...pressedRef.current, button];
    const index = next.length - 1;
    if (target[index] !== button) {
      setMessage(
        `Wrong button at position ${index + 1}: you pressed "${button}" but the sequence needs "${target[index]}". Start again from the beginning.`
      );
      startedAtRef.current = null;
      setPressed([]);
      return;
    }
    if (next.length === 1) startedAtRef.current = Date.now();
    if (next.length === target.length) {
      const elapsed = startedAtRef.current
        ? Date.now() - startedAtRef.current
        : 0;
      if (elapsed > 0) {
        setBestMs((best) => (best === null || elapsed < best ? elapsed : best));
        setMessage(
          `Well done! You completed the sequence in ${(elapsed / 1000).toFixed(2)} seconds. Try again and beat your best time.`
        );
      } else {
        setMessage("Well done! You completed the sequence. Try again and set a best time.");
      }
      startedAtRef.current = null;
      setPressed([]);
      return;
    }
    setMessage(`${next.length} / ${target.length} correct. Keep going.`);
    setPressed(next);
  }

  useEffect(() => {
    function onKey(event) {
      // Never steal keys from form fields, shortcuts, or held-down repeats.
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      const button = KEY_MAP[event.key] || KEY_MAP[event.key.toLowerCase()];
      if (button) {
        event.preventDefault();
        handleButton(button);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function startPractice() {
    if (sequence.length < 3) {
      setMessage("Build a sequence of at least 3 buttons to practise.");
      return;
    }
    setMode("practice");
    setPressed([]);
    startedAtRef.current = null;
    setMessage("Practice started. Press the sequence in the right order, as fast as you can.");
  }

  function clearAll() {
    setSequence([]);
    setPressed([]);
    setMode("build");
    startedAtRef.current = null;
    setCopyMessage("");
    setMessage("Sequence cleared. Build a new one.");
  }

  function resetBest() {
    setBestMs(null);
    setMessage("Best time reset. Complete the sequence to set a new one.");
  }

  return (
    <div className="tool-panel">
      <p className="muted">
        Keyboard: Arrow keys, X, O, S (Square), T (Triangle), Q/E (L1/R1),
        A/D (L2/R2). Or press the buttons below.
      </p>
      {/* Not a live region: the result box below announces changes, and
          two live regions would read every press twice. */}
      <div className="sequence-display">
        {sequence.length > 0 ? sequence.join("  ") : "Sequence is empty — press buttons below to build one"}
      </div>
      <div className="stat-row">
        <div className="stat">
          <strong>{mode === "build" ? "Build" : "Practice"}</strong>
          <span>Current mode</span>
        </div>
        <div className="stat">
          <strong>{pressed.length} / {sequence.length || 0}</strong>
          <span>Correct buttons</span>
        </div>
        <div className="stat">
          <strong>{bestMs ? `${(bestMs / 1000).toFixed(2)}s` : "-"}</strong>
          <span>Best time</span>
        </div>
      </div>

      <div className="pad-grid">
        {BUTTONS.map((button) => (
          <button
            key={button}
            type="button"
            className={`pad-btn${flash === button ? " flash" : ""}`}
            aria-label={`Press ${button}`}
            onClick={() => handleButton(button)}
          >
            {button}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {mode === "build" ? (
          <button type="button" className="btn btn-primary" onClick={startPractice}>
            Start Practice
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setMode("build");
              setPressed([]);
              startedAtRef.current = null;
              setMessage("Build mode. You can change the sequence.");
            }}
          >
            Edit Sequence
          </button>
        )}
        <button type="button" className="btn btn-ghost" onClick={clearAll}>
          Clear
        </button>
        {bestMs !== null && (
          <button type="button" className="btn btn-ghost" onClick={resetBest}>
            Reset best time
          </button>
        )}
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={sequence.length === 0}
          aria-label="Copy your sequence"
          onClick={() =>
            copyResult(
              `My practice sequence: ${sequence.join(" ")}${bestMs ? ` (best time ${(bestMs / 1000).toFixed(2)} seconds)` : ""}`
            )
          }
        >
          Copy result
        </button>
        <span aria-live="polite">{copyMessage}</span>
      </div>

      <div className="result-box" aria-live="polite">
        <p>{message}</p>
      </div>
    </div>
  );
}
