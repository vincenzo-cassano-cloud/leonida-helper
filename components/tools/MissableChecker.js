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

  const allAnswered = QUESTIONS.every((question) => answers[question.id]);

  return (
    <div className="tool-panel">
      {QUESTIONS.map((question) => (
        <div className="field" key={question.id}>
          <label htmlFor={`q-${question.id}`}>{question.label}</label>
          <select
            id={`q-${question.id}`}
            value={answers[question.id] || ""}
            onChange={(event) =>
              setAnswers((prev) => ({
                ...prev,
                [question.id]: event.target.value,
              }))
            }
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
        <p className="muted">Please answer every question first.</p>
      )}
      {result && (
        <div className="result-box" aria-live="polite">
          <strong>{result.title}</strong>
          <p>{result.text}</p>
          <p className="muted">
            This is general advice, not information about any specific mission.
          </p>
        </div>
      )}
    </div>
  );
}
