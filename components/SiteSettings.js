"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  OPEN_SETTINGS_EVENT,
  readSettings,
  writeSettings,
  applySettings,
  TEXT_SIZES,
} from "@/lib/personal";

// Reading settings (text size, reduce motion) + keyboard
// shortcuts help, in one dialog. Opened from the header button
// (custom event) or by pressing "?". Also handles the safe
// "g then key" navigation shortcuts. Nothing here hijacks
// typing: shortcuts are ignored in inputs/textareas/selects and
// content-editable fields, and with Ctrl/Cmd/Alt held (Ctrl+K
// search lives in the Header).

const SHORTCUTS = [
  { keys: "Ctrl / Cmd + K", action: "Search guides and tools" },
  { keys: "?", action: "Open this settings and shortcuts panel" },
  { keys: "g then h", action: "Go to the homepage" },
  { keys: "g then g", action: "Go to all guides" },
  { keys: "g then t", action: "Go to all tools" },
  { keys: "g then f", action: "Open the Guide Finder" },
  { keys: "g then s", action: "Go to your saved guides" },
  { keys: "Esc", action: "Close panels and menus" },
];

const NAV_KEYS = {
  h: "/",
  g: "/guides",
  t: "/tools",
  f: "/guide-finder",
  s: "/saved",
};

const SIZE_LABELS = { small: "Small", medium: "Medium", large: "Large" };

function isTyping(target) {
  return (
    target instanceof HTMLElement &&
    (target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.tagName === "SELECT" ||
      target.isContentEditable)
  );
}

export default function SiteSettings() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState({ textSize: "medium", reduceMotion: null });
  const [deviceReduce, setDeviceReduce] = useState(false);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const pendingGRef = useRef(0);
  const router = useRouter();
  const pathname = usePathname();

  const openPanel = useCallback(() => {
    lastFocusedRef.current = document.activeElement;
    setOpen(true);
  }, []);

  const closePanel = useCallback(() => {
    setOpen(false);
    if (lastFocusedRef.current instanceof HTMLElement) {
      lastFocusedRef.current.focus();
    }
  }, []);

  // Apply stored settings on load (the layout inline script has
  // already applied them pre-paint; this keeps React in sync).
  useEffect(() => {
    const stored = readSettings();
    setSettings(stored);
    setDeviceReduce(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    applySettings(stored);
  }, []);

  useEffect(() => {
    const onOpen = () => openPanel();
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, onOpen);
  }, [openPanel]);

  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape" && open) {
        event.preventDefault();
        closePanel();
        return;
      }
      if (open || isTyping(event.target)) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      if (event.key === "?") {
        event.preventDefault();
        openPanel();
        return;
      }

      // The Cheat Practice tool uses letter keys (t, s, ...)
      // for its sequences, so "g then key" navigation stays
      // out of its way on that page.
      if (pathname === "/tools/cheat-practice") return;

      const now = Date.now();
      if (event.key.toLowerCase() === "g" && now - pendingGRef.current > 900) {
        pendingGRef.current = now;
        return;
      }
      if (now - pendingGRef.current <= 900) {
        const destination = NAV_KEYS[event.key.toLowerCase()];
        pendingGRef.current = 0;
        if (destination) {
          event.preventDefault();
          router.push(destination);
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, openPanel, closePanel, router, pathname]);

  // Focus the close button on open; trap Tab inside the dialog.
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    function onKey(event) {
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function update(next) {
    setSettings(next);
    writeSettings(next);
    applySettings(next);
  }

  if (!open) return null;

  const reduceChecked =
    settings.reduceMotion === null ? deviceReduce : settings.reduceMotion;

  return (
    <div className="settings-overlay" onClick={closePanel}>
      <div
        ref={dialogRef}
        className="settings-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-heading"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="settings-header">
          <h2 id="settings-heading">Reading Settings</h2>
          <button
            ref={closeRef}
            type="button"
            className="btn btn-small btn-ghost"
            onClick={closePanel}
          >
            Close
          </button>
        </div>

        <fieldset className="settings-group">
          <legend>Text size</legend>
          <div className="settings-size-row" role="group" aria-label="Text size">
            {TEXT_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                className={`btn btn-small${settings.textSize === size ? " btn-saved" : " btn-ghost"}`}
                aria-pressed={settings.textSize === size}
                onClick={() => update({ ...settings, textSize: size })}
              >
                {SIZE_LABELS[size]}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="settings-group">
          <label className="settings-toggle">
            <input
              type="checkbox"
              checked={reduceChecked}
              onChange={(event) =>
                update({ ...settings, reduceMotion: event.target.checked })
              }
            />
            <span>
              Reduce motion
              <small>
                Turns off entrance animations and smooth scrolling.
                {settings.reduceMotion === null
                  ? ` Currently following your device setting (${deviceReduce ? "reduced" : "full motion"}).`
                  : ""}
              </small>
            </span>
          </label>
          {settings.reduceMotion !== null && (
            <button
              type="button"
              className="btn btn-small btn-ghost"
              onClick={() => update({ ...settings, reduceMotion: null })}
            >
              Follow my device setting instead
            </button>
          )}
        </div>

        <p className="muted settings-note">
          Settings are stored in your browser only, on this device.
          Nothing is sent to us.
        </p>

        <h3 className="mini-heading">Keyboard Shortcuts</h3>
        <table className="shortcuts-table">
          <tbody>
            {SHORTCUTS.map((shortcut) => (
              <tr key={shortcut.keys}>
                <th scope="row">
                  <kbd>{shortcut.keys}</kbd>
                </th>
                <td>{shortcut.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
