"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Slim navigation feedback: a thin 3px progress bar at the very top of
// the viewport while an internal link navigation is in flight. Nothing
// else — nothing covers or blocks the page; pointer-events none.
// The bar completes when the pathname changes, and a safety timeout
// guarantees it can never get stuck. Fully skipped when the visitor
// prefers reduced motion.

const SAFETY_MS = 6000; // force-complete if navigation never lands
const FINISH_MS = 300; // time at 100% before fading out

function reducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function PageTransitions() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const [width, setWidth] = useState(0);

  const loading = useRef(false);
  const trickle = useRef(null);
  const timers = useRef([]);

  function later(fn, ms) {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  }

  function clearAll() {
    if (trickle.current) {
      clearInterval(trickle.current);
      trickle.current = null;
    }
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }

  function finish() {
    if (!loading.current) return;
    loading.current = false;
    clearAll();
    setWidth(100);
    later(() => {
      setActive(false);
      later(() => setWidth(0), FINISH_MS);
    }, FINISH_MS);
  }

  function start() {
    clearAll();
    loading.current = true;
    setActive(true);
    setWidth(18);
    // Ease toward 85% while waiting; the last stretch happens on arrival.
    trickle.current = setInterval(() => {
      setWidth((w) => (w < 85 ? w + Math.max(1, (85 - w) * 0.12) : w));
    }, 220);
    later(finish, SAFETY_MS);
  }

  // Complete the bar when the route actually changes.
  const firstRoute = useRef(true);
  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    finish();
    // Gentle fade/rise for the incoming page (skipped for reduced motion).
    if (!reducedMotion()) {
      const main = document.querySelector("main");
      if (main) {
        main.classList.remove("page-enter");
        void main.offsetWidth; // restart the animation
        main.classList.add("page-enter");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Start the bar on internal link clicks only.
  useEffect(() => {
    function onClick(event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 || // left click only (ignores middle/right)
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

      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("#")) return; // in-page anchor

      let url;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      // mailto:, tel: and anything non-web never navigates in-app.
      if (url.protocol !== "http:" && url.protocol !== "https:") return;
      if (url.origin !== window.location.origin) return; // external
      // Same page (including hash-only jumps): nothing to wait for.
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      ) {
        return;
      }

      start();
    }

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearAll();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`nav-progress${active ? " active" : ""}`}
      aria-hidden="true"
    >
      <span className="nav-progress-fill" style={{ width: `${width}%` }} />
    </div>
  );
}
