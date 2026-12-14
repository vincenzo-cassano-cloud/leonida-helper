"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "leonida-save-slots";
const MAX_LABEL_LENGTH = 60;
const MAX_NOTE_LENGTH = 200;
const MAX_SLOTS = 50;

function todayValue() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function daysSince(dateValue) {
  const saved = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(saved.getTime())) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((today - saved) / 86400000);
}

function describeAge(dateValue) {
  const days = daysSince(dateValue);
  if (days === null) return "Date not recognised";
  if (days === 0) return "Saved today";
  if (days === 1) return "Saved yesterday (1 day ago)";
  if (days > 1) return `Saved ${days} days ago`;
  if (days === -1) return "Dated tomorrow";
  return `Dated ${Math.abs(days)} days from now`;
}

function formatDate(dateValue) {
  const date = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateValue;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function SaveRotation() {
  const [slots, setSlots] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [label, setLabel] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const [confirmingClear, setConfirmingClear] = useState(false);

  useEffect(() => {
    setDate(todayValue());
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // Normalise restored slots: older or hand-edited entries may be
          // missing an id or note, which would break keys and deletion.
          setSlots(
            parsed
              .filter(
                (slot) =>
                  slot &&
                  typeof slot.label === "string" &&
                  slot.label.trim() !== "" &&
                  typeof slot.date === "string" &&
                  !Number.isNaN(new Date(`${slot.date}T00:00:00`).getTime())
              )
              .slice(0, MAX_SLOTS)
              .map((slot, index) => ({
                id:
                  typeof slot.id === "string" && slot.id !== ""
                    ? slot.id
                    : `restored-${index}-${slot.date}`,
                label: slot.label.trim().slice(0, MAX_LABEL_LENGTH),
                note:
                  typeof slot.note === "string"
                    ? slot.note.trim().slice(0, MAX_NOTE_LENGTH)
                    : "",
                date: slot.date,
              }))
          );
        }
      }
    } catch {
      // If localStorage is unavailable or corrupted, start with an empty list.
    }
    setLoaded(true);
  }, []);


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

  function persist(next) {
    setSlots(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // The list still works for this visit if saving is unavailable.
    }
  }

  function addSlot(event) {
    event.preventDefault();
    const cleanLabel = label.trim();
    const cleanNote = note.trim();

    if (!cleanLabel) {
      setError("Give this save slot a short label first, such as “Before the big choice”.");
      return;
    }
    if (cleanLabel.length > MAX_LABEL_LENGTH) {
      setError(
        `Labels can be at most ${MAX_LABEL_LENGTH} characters. Yours is ${cleanLabel.length} — try shortening it.`
      );
      return;
    }
    if (cleanNote.length > MAX_NOTE_LENGTH) {
      setError(
        `Notes can be at most ${MAX_NOTE_LENGTH} characters. Yours is ${cleanNote.length} — try shortening it.`
      );
      return;
    }
    if (!date || Number.isNaN(new Date(`${date}T00:00:00`).getTime())) {
      setError("Please choose the date this save was made.");
      return;
    }
    if (slots.length >= MAX_SLOTS) {
      setError(
        `You already have ${MAX_SLOTS} slots recorded, which is the limit here. Delete an old slot before adding another.`
      );
      return;
    }

    const slot = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      label: cleanLabel,
      note: cleanNote,
      date,
    };
    persist([slot, ...slots]);
    setLabel("");
    setNote("");
    setDate(todayValue());
    setError("");
    setConfirmingClear(false);
  }

  function deleteSlot(id) {
    persist(slots.filter((slot) => slot.id !== id));
    setConfirmingClear(false);
  }

  function clearAll() {
    persist([]);
    setConfirmingClear(false);
    setError("");
  }

  return (
    <div className="tool-panel">
      <form onSubmit={addSlot} noValidate>
        <div className="field-row">
          <div className="field">
            <label htmlFor="save-slot-label">
              Save slot label (max {MAX_LABEL_LENGTH} characters)
            </label>
            <input
              id="save-slot-label"
              type="text"
              maxLength={MAX_LABEL_LENGTH}
              autoComplete="off"
              placeholder="e.g. Before the big choice"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "save-slot-error" : undefined}
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="save-slot-date">Date saved</label>
            <input
              id="save-slot-date"
              type="date"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "save-slot-error" : undefined}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>
        <div className="field">
          <label htmlFor="save-slot-note">
            Note (optional, max {MAX_NOTE_LENGTH} characters)
          </label>
          <input
            id="save-slot-note"
            type="text"
            maxLength={MAX_NOTE_LENGTH}
            autoComplete="off"
            placeholder="e.g. Money and vehicles untouched; story choice not made yet"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "save-slot-error" : undefined}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Add Save Slot
        </button>
      </form>

      <div aria-live="polite">
        {error && (
          <div className="result-box">
            <p className="field-error" role="alert" id="save-slot-error">
              {error}
            </p>
          </div>
        )}

        {!loaded && <p className="muted">Loading your saved slots…</p>}

        {loaded && slots.length === 0 && (
          <div className="notice" style={{ marginTop: "18px" }}>
            <p>
              No save slots recorded yet. Add your first one above — for
              example, the manual save you made before a major story moment —
              and it will be remembered in this browser.
            </p>
          </div>
        )}

        {loaded && slots.length > 0 && (
          <>
            <p className="muted">
              You have {slots.length}{" "}
              {slots.length === 1 ? "save slot" : "save slots"} recorded.
              This list is stored only in this browser; it does not change
              your actual game saves.
            </p>
            {slots.map((slot) => (
              <div className="check-item" key={slot.id}>
                <span style={{ flex: 1 }}>
                  <strong>{slot.label}</strong>
                  <br />
                  <span className="muted">
                    {formatDate(slot.date)} · {describeAge(slot.date)}
                  </span>
                  {slot.note && (
                    <>
                      <br />
                      {slot.note}
                    </>
                  )}
                </span>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => deleteSlot(slot.id)}
                  aria-label={`Delete save slot ${slot.label}`}
                >
                  Delete
                </button>
              </div>
            ))}

            {confirmingClear ? (
              <div className="result-box">
                <p>
                  Remove all {slots.length} recorded slots from this browser?
                  Your actual game saves will not be touched.
                </p>
                <div className="chip-row">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={clearAll}
                  >
                    Yes, clear all
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setConfirmingClear(false)}
                  >
                    Keep my slots
                  </button>
                </div>
              </div>
            ) : (
              <div className="tool-actions">
                <button
                  type="button"
                  className="copy-btn"
                  aria-label="Copy recorded save slots"
                  onClick={() =>
                    copyResult(
                      slots
                        .map(
                          (slot) =>
                            `${slot.label} — ${formatDate(slot.date)} (${describeAge(slot.date)})${slot.note ? ` — ${slot.note}` : ""}`
                        )
                        .join("\n")
                    )
                  }
                >
                  Copy result
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setConfirmingClear(true)}
                >
                  Clear All Slots
                </button>
                <span aria-live="polite">{copyMessage}</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
