// Personal, browser-only preferences (saved/read guides,
// favourite/recent tools, reading settings). Everything lives in
// localStorage on the visitor's device: no account, no cookies,
// nothing sent to us. Keys are namespaced "leonida-hq-" and are
// documented in README.md and the Privacy Policy.
//
// Every read is sanitised: corrupt or hand-edited storage must
// never break a page, it just reads as "nothing stored yet".

export const KEYS = {
  savedGuides: "leonida-hq-saved-guides",
  recentGuides: "leonida-hq-recent-guides",
  readGuides: "leonida-hq-read-guides",
  favouriteTools: "leonida-hq-favourite-tools",
  recentTools: "leonida-hq-recent-tools",
  settings: "leonida-hq-settings",
};

// Fired on window whenever a personal list/settings change in
// this tab, so badges and strips update without a reload. The
// native "storage" event covers other tabs.
export const PERSONAL_EVENT = "leonida-hq:personal-change";

// Fired by the header Settings button; SiteSettings listens.
export const OPEN_SETTINGS_EVENT = "leonida-hq:open-settings";

function notify(key) {
  try {
    window.dispatchEvent(new CustomEvent(PERSONAL_EVENT, { detail: { key } }));
  } catch {
    // Non-browser environment: nothing to notify.
  }
}

export function readList(key) {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    // Strings only, de-duplicated, sane length cap.
    return [...new Set(parsed.filter((x) => typeof x === "string" && x.length <= 120))].slice(0, 200);
  } catch {
    return [];
  }
}

export function writeList(key, list) {
  try {
    window.localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // Private mode / storage full: personalisation is a nicety,
    // never an error worth showing the visitor.
  }
  notify(key);
}

// Toggle membership; returns the new list. Newest first.
export function toggleInList(key, item, cap = 50) {
  const list = readList(key);
  const next = list.includes(item)
    ? list.filter((entry) => entry !== item)
    : [item, ...list].slice(0, cap);
  writeList(key, next);
  return next;
}

// Move item to the front (recently used/read), capped.
export function touchList(key, item, cap = 8) {
  const next = [item, ...readList(key).filter((entry) => entry !== item)].slice(0, cap);
  writeList(key, next);
  return next;
}

export const TEXT_SIZES = ["small", "medium", "large"];

export function readSettings() {
  const fallback = { textSize: "medium", reduceMotion: null };
  try {
    const raw = window.localStorage.getItem(KEYS.settings);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return fallback;
    return {
      textSize: TEXT_SIZES.includes(parsed.textSize) ? parsed.textSize : "medium",
      // null = follow the device's prefers-reduced-motion.
      reduceMotion: typeof parsed.reduceMotion === "boolean" ? parsed.reduceMotion : null,
    };
  } catch {
    return fallback;
  }
}

export function writeSettings(settings) {
  try {
    window.localStorage.setItem(KEYS.settings, JSON.stringify(settings));
  } catch {
    // As above: never surface a storage error.
  }
  notify(KEYS.settings);
}

// Apply settings to <html> so CSS can react. Called on load by
// SiteSettings and mirrored by the inline script in app/layout.js
// (which runs before first paint to avoid a flash of wrong size).
export function applySettings(settings) {
  const root = document.documentElement;
  root.dataset.textSize = settings.textSize;
  const devicePrefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reduce = settings.reduceMotion === null ? devicePrefersReduced : settings.reduceMotion;
  root.dataset.reduceMotion = reduce ? "true" : "false";
  return reduce;
}

// Subscribe to personal-data changes (this tab + other tabs).
// Returns an unsubscribe function.
export function onPersonalChange(handler) {
  const onCustom = (event) => handler(event.detail?.key);
  const onStorage = (event) => handler(event.key);
  window.addEventListener(PERSONAL_EVENT, onCustom);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(PERSONAL_EVENT, onCustom);
    window.removeEventListener("storage", onStorage);
  };
}

// Copy text with a fallback for older browsers / denied
// clipboard permission. Returns true when the copy worked.
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

// Effective reduced-motion preference: the visitor's explicit
// site setting (mirrored onto <html data-reduce-motion> by the
// layout script / SiteSettings) wins over the device setting.
export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  const setting = document.documentElement.dataset.reduceMotion;
  if (setting === "true") return true;
  if (setting === "false") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
