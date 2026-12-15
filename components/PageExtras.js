"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { prefersReducedMotion } from "@/lib/personal";

// Reading progress bar on guide pages + a back-to-top button.
// Both are progressive enhancements: nothing depends on them,
// and reduced-motion users get instant scrolling.
export default function PageExtras() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const isGuide = pathname?.startsWith("/guides/") && pathname !== "/guides";

  useEffect(() => {
    let ticking = false;
    function update() {
      ticking = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
      setShowTop(y > 900);
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  function toTop() {
    const reduced = prefersReducedMotion();
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    // The button unmounts once at the top; move focus somewhere
    // sensible instead of dropping it on <body>.
    document.getElementById("main")?.focus({ preventScroll: true });
  }

  return (
    <>
      {isGuide && (
        <div className="reading-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      )}
      {showTop && (
        <button
          type="button"
          className="back-to-top"
          onClick={toTop}
          aria-label="Back to top"
        >
          <span aria-hidden="true">↑</span>
        </button>
      )}
    </>
  );
}
