"use client";

import { useEffect } from "react";

// Adds mouse-move 3D tilt (via CSS variables) to cards and panels, plus
// gentle hero parallax. Desktop fine-pointer only; respects
// prefers-reduced-motion. Transform/opacity only, no layout shift.
const TILT_SELECTOR =
  ".card, .trending-item, .stat, .tool-panel, .prev-next-link, .faq-item";

export default function TiltFX() {
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!fine || reduced) return undefined;

    let current = null;

    function reset(el) {
      if (!el) return;
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
    }

    function onMove(event) {
      const hero = event.target.closest?.(".hero");
      if (hero) {
        const r = hero.getBoundingClientRect();
        const px = (event.clientX - r.left) / r.width - 0.5;
        const py = (event.clientY - r.top) / r.height - 0.5;
        hero.style.setProperty("--hx", px.toFixed(3));
        hero.style.setProperty("--hy", py.toFixed(3));
      }

      const el = event.target.closest?.(TILT_SELECTOR);
      if (el !== current) {
        reset(current);
        current = el;
      }
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      el.style.setProperty("--ry", `${((px - 0.5) * 10).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${((0.5 - py) * 10).toFixed(2)}deg`);
      el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    }

    function onLeave() {
      reset(current);
      current = null;
    }

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      reset(current);
    };
  }, []);

  return null;
}
