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
  const [startedAt, setStartedAt] = useState(null);
  const [bestMs, setBestMs] = useState(null);
  const [message, setMessage] = useState(
    "First build your sequence: press the buttons below or use your keyboard."
  );
  const [flash, setFlash] = useState("");
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const sequenceRef = useRef(sequence);
  sequenceRef.current = sequence;

  function handleButton(button) {
    setFlash(button);
    window.setTimeout(() => setFlash(""), 160);

    if (modeRef.current === "build") {
      if (sequenceRef.current.length >= 16) {
        setMessage("That sequence is too long. Keep it to 16 buttons at most.");
        return;
      }
      setSequence((prev) => [...prev, button]);
      return;
    }

    // practice mode
    const target = sequenceRef.current;
    if (target.length === 0) return;
    setPressed((prev) => {
      const next = [...prev, button];
      const index = next.length - 1;
      if (target[index] !== button) {
        setMessage(
          `Wrong button. ${index + 1} At position "${target[index]}" you needed "${button}" Start again.`
        );
        setStartedAt(null);
        return [];
      }
      if (next.length === 1) setStartedAt(Date.now());
      if (next.length === target.length) {
        const elapsed = startedAt ? Date.now() - startedAt : 0;
        if (elapsed > 0) {
          setBestMs((best) => (best === null || elapsed < best ? elapsed : best));
          setMessage(
            `Well done! You completed the sequence in ${(elapsed / 1000).toFixed(2)} seconds. Try again and beat your record.`
          );
        } else {
          setMessage("Well done! You completed the sequence in sahi dabayi.");
        }
        setStartedAt(null);
        return [];
      }
      setMessage(`${next.length} / ${target.length} correct. Keep going.`);
      return next;
    });
  }

  useEffect(() => {
    function onKey(event) {
      const button = KEY_MAP[event.key] || KEY_MAP[event.key.toLowerCase()];
      if (button) {
        event.preventDefault();
        handleButton(button);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startedAt]);

  function startPractice() {
    if (sequence.length < 3) {
      setMessage("Build a sequence of at least 3 buttons to practise.");
      return;
    }
    setMode("practice");
    setPressed([]);
    setStartedAt(null);
    setMessage("Practice started. Press the sequence in the right order, as fast as you can.");
  }

  function clearAll() {
    setSequence([]);
    setPressed([]);
    setMode("build");
    setStartedAt(null);
    setMessage("Sequence cleared. Build a new one.");
  }

  return (
    <div className="tool-panel">
      <p className="muted">
        Keyboard: Arrow keys, X, O, S (Square), T (Triangle), Q/E (L1/R1),
        A/D (L2/R2). Or press the buttons below.
      </p>
      <div className="sequence-display" aria-live="polite">
        {sequence.length > 0 ? sequence.join("  ") : "Sequence is empty"}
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
              setMessage("Build mode. You can change the sequence.");
            }}
          >
            Edit Sequence
          </button>
        )}
        <button type="button" className="btn btn-ghost" onClick={clearAll}>
          Clear
        </button>
      </div>

      <div className="result-box" aria-live="polite">
        <p>{message}</p>
      </div>
    </div>
  );
}
