"use client";

import { useState } from "react";

const QUESTIONS = [
  {
    id: "chapter",
    label: "Where are you in the game right now?",
    options: [
      { value: "start", label: "At the start of the game", score: 0 },
      { value: "middle", label: "In the middle of the story", score: 1 },
      { value: "bigChoice", label: "A big story choice or new chapter is near", score: 3 },
      { value: "end", label: "Near the end of the story", score: 2 },
    ],
  },
  {
    id: "save",
    label: "When did you last make a manual save?",
    options: [
      { value: "justNow", label: "Just now", score: 0 },
      { value: "today", label: "Earlier in today's session", score: 1 },
      { value: "old", label: "Long ago, I do not remember", score: 3 },
      { value: "never", label: "I have never made a manual save", score: 4 },
    ],
  },
  {
    id: "side",
    label: "Is any side activity unfinished?",
    options: [
      { value: "no", label: "No, everything is finished", score: 0 },
      { value: "maybe", label: "Maybe, I am not sure", score: 2 },
      { value: "yes", label: "Yes, something is unfinished", score: 3 },
    ],
  },
  {
    id: "goal",
    label: "What is your goal?",
    options: [
      { value: "story", label: "Just enjoy the story", score: 0 },
      { value: "collect", label: "I want collectibles too", score: 2 },
      { value: "hundred", label: "I am aiming for 100% / platinum", score: 3 },
    ],
  },
];

export default function MissableChecker() {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  function check() {
    let score = 0;
    for (const question of QUESTIONS) {
      const chosen = question.options.find(
        (option) => option.value === answers[question.id]
      );
      if (chosen) score += chosen.score;
    }
    if (score >= 7) {
      setResult({
        title: "Save now, then move on",
        text: "In your situation a manual save is very important. Make a fresh manual save first, keep a backup in another slot if you can, check your side activities, and only then start the big choice or new chapter.",
      });
    } else if (score >= 4) {
      setResult({
        title: "Saving would be wise",
        text: "The risk is moderate. Make a manual save before moving on and note your progress in the tracker. A ten-second save can protect hours of work.",
      });
    } else {
      setResult({
        title: "You are safe, but keep the habit",
        text: "The risk is low right now. Still, keep the habit of saving at the end of every session and before major missions. That habit protects you from missable content later.",
      });
    }
  }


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
    setAnswers({});
    setResult(null);
    setCopyMessage("");
  }

  const allAnswered = QUESTIONS.every((question) => answers[question.id]);

  return (
    <div className="tool-panel">
      {QUESTIONS.map((question) => (
        <div className="field" key={question.id}>
          <label htmlFor={`q-${question.id}`}>{question.label}</label>
          <select
            id={`q-${question.id}`}
            required
            aria-describedby={!allAnswered ? "missable-hint" : undefined}
            value={answers[question.id] || ""}
            onChange={(event) => {
              setAnswers((prev) => ({
                ...prev,
                [question.id]: event.target.value,
              }));
              // Advice no longer matches the answers once one changes.
              setResult(null);
              setCopyMessage("");
            }}
          >
            <option value="">Choose an answer</option>
            {question.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      ))}
      <button
        type="button"
        className="btn btn-primary"
        onClick={check}
        disabled={!allAnswered}
        style={{ opacity: allAnswered ? 1 : 0.55 }}
      >
        Get Save Advice
      </button>
      {!allAnswered && (
        <p className="muted" id="missable-hint">
          Please answer every question first — your save advice will appear
          below.
        </p>
      )}
      <div className="result-box" aria-live="polite">
        {result ? (
          <>
            <strong>{result.title}</strong>
            <p>{result.text}</p>
            <p className="muted">
              This is general advice, not information about any specific
              mission.
            </p>
          </>
        ) : (
          <p>
            {allAnswered
              ? "Press “Get Save Advice” and your recommendation will appear here."
              : "Your save advice will appear here once every question is answered."}
          </p>
        )}
      </div>
      <div className="tool-actions">
        <button
          type="button"
          className="copy-btn"
          disabled={!result}
          aria-label="Copy save advice result"
          onClick={() => copyResult(`${result.title}: ${result.text}`)}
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
