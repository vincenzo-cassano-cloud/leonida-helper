"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { guideMeta } from "@/lib/guide-meta";
import { tools } from "@/lib/tools";
import { GuideCard, ToolCard } from "@/components/Cards";
import { copyText } from "@/lib/personal";
import {
  QUESTIONS,
  recommend,
  answersToParams,
  answersFromParams,
  answerLabel,
} from "@/lib/guide-finder";

// Five-question quiz recommending three real guides + one tool.
// Answers stay in the browser; a finished result puts the answer
// ids in the URL so it can be shared or bookmarked.
export default function GuideFinderClient() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [message, setMessage] = useState("");
  const headingRef = useRef(null);

  // Shared/bookmarked result link: ?exp=new&goal=money&...
  useEffect(() => {
    const fromUrl = answersFromParams(window.location.search);
    if (fromUrl) {
      setAnswers(fromUrl);
      setFinished(true);
    }
  }, []);

  const result = useMemo(() => {
    if (!finished) return null;
    const { guideSlugs, toolSlug } = recommend(answers);
    const bySlug = new Map(guideMeta.map((guide) => [guide.slug, guide]));
    return {
      guides: guideSlugs.map((slug) => bySlug.get(slug)).filter(Boolean),
      tool: tools.find((tool) => tool.slug === toolSlug) || null,
    };
  }, [finished, answers]);

  function choose(optionId) {
    const question = QUESTIONS[step];
    const next = { ...answers, [question.id]: optionId };
    setAnswers(next);
    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
    } else {
      setFinished(true);
      const url = `${window.location.pathname}?${answersToParams(next)}`;
      window.history.replaceState(null, "", url);
    }
    // Keep keyboard/screen-reader users oriented as steps change.
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function back() {
    if (step > 0) {
      setStep(step - 1);
      requestAnimationFrame(() => headingRef.current?.focus());
    }
  }

  function restart() {
    setAnswers({});
    setStep(0);
    setFinished(false);
    setMessage("");
    window.history.replaceState(null, "", window.location.pathname);
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  async function copyResultLink() {
    const ok = await copyText(window.location.href);
    setMessage(
      ok
        ? "Result link copied — anyone opening it sees the same recommendations."
        : "Copy the address from your browser bar to share this result."
    );
  }

  if (finished && result) {
    return (
      <div className="guide-finder">
        <h2 ref={headingRef} tabIndex={-1} className="guide-finder-heading">
          Your three guides to start with
        </h2>
        <p className="sub">
          Based on your answers:{" "}
          {QUESTIONS.map((q) => answerLabel(q.id, answers[q.id])).join(" · ")}
        </p>
        <div className="grid">
          {result.guides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
        {result.tool && (
          <>
            <h3 className="mini-heading">And one tool that pairs with them</h3>
            <div className="grid">
              <ToolCard tool={result.tool} />
            </div>
          </>
        )}
        <div className="guide-actions">
          <button type="button" className="btn btn-small btn-ghost" onClick={copyResultLink}>
            Copy result link
          </button>
          <button type="button" className="btn btn-small btn-ghost" onClick={restart}>
            Start again
          </button>
          <Link className="btn btn-small btn-ghost" href="/guides">
            Browse all {guideMeta.length} guides
          </Link>
          <span className="guide-actions-message" role="status" aria-live="polite">
            {message}
          </span>
        </div>
      </div>
    );
  }

  const question = QUESTIONS[step];
  return (
    <div className="guide-finder">
      <p className="guide-finder-progress" aria-live="polite">
        Question {step + 1} of {QUESTIONS.length}
      </p>
      <div
        className="read-progress-bar guide-finder-bar"
        role="progressbar"
        aria-valuenow={step + 1}
        aria-valuemin={1}
        aria-valuemax={QUESTIONS.length}
        aria-label={`Question ${step + 1} of ${QUESTIONS.length}`}
      >
        <span style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }} />
      </div>
      <h2 ref={headingRef} tabIndex={-1} className="guide-finder-heading">
        {question.question}
      </h2>
      <div className="guide-finder-options" role="group" aria-label={question.question}>
        {question.options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`guide-finder-option${answers[question.id] === option.id ? " is-chosen" : ""}`}
            aria-pressed={answers[question.id] === option.id}
            onClick={() => choose(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      {step > 0 && (
        <div className="guide-actions">
          <button type="button" className="btn btn-small btn-ghost" onClick={back}>
            ← Back
          </button>
        </div>
      )}
    </div>
  );
}
