"use client";

import { useState } from "react";

const CHECKLIST = `Neon Vice HQ - Beginner Checklist
[ ] Make a manual save before every major mission
[ ] Rotate save slots: current, backup, old safe point
[ ] Spend in order: needs, improvements, style
[ ] Keep an emergency money balance
[ ] Check the date on every guide you follow
[ ] Never download GTA 6 from unofficial sites or APKs
[ ] Take a break every hour`;

export default function CopyChecklist() {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(CHECKLIST);
      setCopied(true);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="notice">
      <h3 style={{ marginTop: 0 }}>Take the beginner checklist with you</h3>
      <p>
        No sign-up and no email form. Copy this short checklist into your
        notes app, and bookmark this page so the guides and tools are one tap
        away during your next session.
      </p>
      <pre className="checklist-pre">{CHECKLIST}</pre>
      <button type="button" className="btn btn-primary" onClick={copy}>
        {copied ? "Copied" : "Copy Checklist"}
      </button>
      <p className="visually-hidden" role="status" aria-live="polite">
        {copied ? "Checklist copied to your clipboard." : ""}
      </p>
      {failed && (
        <p className="muted" role="alert">
          Copying was blocked by your browser. Select the text above and copy
          it manually instead.
        </p>
      )}
    </div>
  );
}
