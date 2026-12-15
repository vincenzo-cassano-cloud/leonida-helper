"use client";

import { useEffect } from "react";

// Gentle scroll-reveal manager. Elements with the `reveal` class fade
// and rise into place the first time they enter the viewport, staggered
// by their position among siblings (so grids cascade softly).
//
// Progressive enhancement: the hidden starting state only exists under
// `html.js` (set by a tiny inline script in the layout). With JavaScript
// off, nothing is ever hidden. If this component somehow fails to run,
// the layout's fallback timer reveals everything after 2.5s. Visitors
// who prefer reduced motion get everything shown immediately.

export default function Reveal() {
  useEffect(() => {
    // We are alive — cancel the layout's reveal-everything fallback.
    if (window.__revealFallback) {
      clearTimeout(window.__revealFallback);
      window.__revealFallback = null;
    }

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function showAll() {
      document
        .querySelectorAll(".reveal:not(.is-visible)")
        .forEach((el) => el.classList.add("is-visible", "reveal-done"));
    }

    if (reduced || !("IntersectionObserver" in window)) {
      showAll();
      const mo = new MutationObserver(showAll);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          observer.unobserve(el);
          el.classList.add("is-visible");
          // Once the entrance finishes, hand transitions back to the
          // element's normal hover styling (no leftover delay).
          const delay = parseFloat(el.dataset.revealDelay || "0");
          setTimeout(() => {
            el.classList.add("reveal-done");
            el.style.transitionDelay = "";
          }, 700 + delay);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    function scan() {
      const pending = document.querySelectorAll(
        ".reveal:not(.is-visible):not([data-reveal-observed])"
      );
      pending.forEach((el) => {
        el.dataset.revealObserved = "1";
        // Stagger by position among reveal siblings in the same parent,
        // capped so long grids never feel slow.
        const siblings = el.parentElement
          ? Array.from(el.parentElement.children).filter((child) =>
              child.classList?.contains("reveal")
            )
          : [el];
        const index = Math.max(0, siblings.indexOf(el));
        const delay = (index % 6) * 70;
        el.dataset.revealDelay = String(delay);
        if (delay) el.style.transitionDelay = `${delay}ms`;
        observer.observe(el);
      });
    }

    scan();

    // Keyboard users must never tab into invisible content:
    // reveal immediately (no stagger) when focus lands inside.
    function onFocusIn(event) {
      const el = event.target.closest?.(".reveal:not(.is-visible)");
      if (!el) return;
      el.style.transitionDelay = "0ms";
      el.classList.add("is-visible", "reveal-done");
      observer.unobserve(el);
    }
    document.addEventListener("focusin", onFocusIn);

    // New content (route changes, guide filtering) gets picked up too.
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan();

    // Keyboard users must never tab into invisible content:
    // reveal immediately (no stagger) when focus lands inside.
    function onFocusIn(event) {
      const el = event.target.closest?.(".reveal:not(.is-visible)");
      if (!el) return;
      el.style.transitionDelay = "0ms";
      el.classList.add("is-visible", "reveal-done");
      observer.unobserve(el);
    }
    document.addEventListener("focusin", onFocusIn);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mo.disconnect();
      document.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  return null;
}
