"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";

// Branded splash on full load/refresh + click/navigation transition
// (top progress bar + subtle logo-pulse overlay) + page entrance on every
// route change, including back/forward. Decorative only: aria-hidden,
// pointer-events none (except the brief splash), never traps focus, and
// fully disabled under prefers-reduced-motion. Content stays in the HTML,
// so SEO is unaffected; a CSS fallback auto-hides the splash even if JS
// never runs.

const SPLASH_HOLD_MS = 950; // splash fully visible
const SPLASH_EXIT_MS = 450; // 3D fade/scale exit
const NAV_MIN_MS = 320; // minimum time the click transition is visible
const NAV_FINISH_MS = 320; // bar completes + overlay fades
const NAV_SAFETY_MS = 4000; // never leave a stuck overlay

const NAME = "LEONIDA HQ";

function reducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function PageTransitions() {
  const pathname = usePathname();
  // "show" -> "exit" -> "done" (unmounted)
  const [splash, setSplash] = useState("show");
  // "idle" -> "loading" -> "finishing" -> "idle"
  const [nav, setNav] = useState("idle");

  const firstRoute = useRef(true);
  const navStart = useRef(0);
  const timers = useRef([]);

  function later(fn, ms) {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  }

  function clearTimers() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }

  // Splash on mount (every full load / refresh).
  useEffect(() => {
    if (reducedMotion()) {
      setSplash("done");
      return undefined;
    }
    const exitId = setTimeout(() => setSplash("exit"), SPLASH_HOLD_MS);
    const doneId = setTimeout(
      () => setSplash("done"),
      SPLASH_HOLD_MS + SPLASH_EXIT_MS
    );
    return () => {
      clearTimeout(exitId);
      clearTimeout(doneId);
    };
  }, []);

  // Page entrance + finish click transition on every route change
  // (link clicks and back/forward both change the pathname).
  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      return undefined;
    }
    if (reducedMotion()) return undefined;

    const main = document.getElementById("main");
    if (main) {
      main.classList.remove("page-enter");
      void main.offsetWidth; // restart the animation
      main.classList.add("page-enter");
    }

    if (navStart.current) {
      const elapsed = Date.now() - navStart.current;
      const wait = Math.max(0, NAV_MIN_MS - elapsed);
      later(() => {
        setNav("finishing");
        later(() => {
          setNav("idle");
          navStart.current = 0;
        }, NAV_FINISH_MS);
      }, wait);
    } else {
      // Back/forward or programmatic navigation: quick bar flash.
      navStart.current = Date.now();
      setNav("loading");
      later(() => {
        setNav("finishing");
        later(() => {
          setNav("idle");
          navStart.current = 0;
        }, NAV_FINISH_MS);
      }, NAV_MIN_MS);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Intercept internal link clicks to start the transition.
  useEffect(() => {
    function onClick(event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        reducedMotion()
      ) {
        return;
      }
      const anchor = event.target.closest?.("a[href]");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      let url;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return; // external
      if (url.protocol !== "http:" && url.protocol !== "https:") return;
      // Same page (including hash-only jumps): no transition.
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      ) {
        return;
      }

      clearTimers();
      navStart.current = Date.now();
      setNav("loading");
      // Safety: if navigation is instant, blocked or fails, never stick.
      later(() => {
        setNav("finishing");
        later(() => {
          setNav("idle");
          navStart.current = 0;
        }, NAV_FINISH_MS);
      }, NAV_SAFETY_MS);
    }

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {splash !== "done" && (
        <div
          className={`splash${splash === "exit" ? " splash-exit" : ""}`}
          aria-hidden="true"
        >
          <div className="splash-inner">
            <div className="splash-ring">
              <Logo size={104} className="splash-logo" />
            </div>
            <p className="splash-name" aria-hidden="true">
              {NAME.split("").map((ch, i) => (
                <span
                  key={i}
                  className="splash-letter"
                  style={{ animationDelay: `${0.08 + i * 0.045}s` }}
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </p>
            <p className="splash-tag">Guides &amp; Tools Headquarters</p>
            <div className="splash-bar">
              <span className="splash-bar-fill" />
            </div>
          </div>
        </div>
      )}

      <div
        className={`nav-progress${nav !== "idle" ? " is-active" : ""}${
          nav === "finishing" ? " is-finishing" : ""
        }`}
        aria-hidden="true"
      >
        <span className="nav-progress-fill" />
      </div>

      {nav !== "idle" && (
        <div
          className={`nav-overlay${nav === "finishing" ? " is-finishing" : ""}`}
          aria-hidden="true"
        >
          <Logo size={64} className="nav-overlay-logo" />
        </div>
      )}
    </>
  );
}
