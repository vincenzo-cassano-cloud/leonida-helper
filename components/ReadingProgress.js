"use client";

import { useEffect, useState } from "react";
import { KEYS, readList, onPersonalChange } from "@/lib/personal";

// Honest reading progress: guides the visitor marked as read,
// out of the real total. Renders nothing until at least one
// guide is marked read (unless showWhenEmpty, for /saved).
export default function ReadingProgress({ total, validSlugs = null, showWhenEmpty = false }) {
  const [readCount, setReadCount] = useState(null);

  useEffect(() => {
    const update = () => {
      const read = readList(KEYS.readGuides);
      // Count only guides that still exist, so a removed guide
      // can never inflate the number.
      const counted = validSlugs
        ? read.filter((slug) => validSlugs.includes(slug))
        : read;
      setReadCount(Math.min(counted.length, total));
    };
    update();
    return onPersonalChange((key) => {
      if (!key || key === KEYS.readGuides) update();
    });
  }, [total, validSlugs]);

  if (readCount === null) return null;
  if (readCount === 0 && !showWhenEmpty) return null;

  const percent = total > 0 ? Math.round((readCount / total) * 100) : 0;

  return (
    <div className="read-progress-summary">
      <p className="read-progress-text">
        {readCount === 0 ? (
          <>
            You haven&apos;t marked any guides as read yet. Open a guide and
            tap <strong>Mark as read</strong> when you finish it — your
            progress will show here, in your browser only.
          </>
        ) : (
          <>
            You&apos;ve read <strong>{readCount}</strong> of{" "}
            <strong>{total}</strong> guides ({percent}%).
            {readCount >= total
              ? " That's the whole library — nicely done."
              : " Keep going at your own pace."}
          </>
        )}
      </p>
      <div
        className="read-progress-bar"
        role="progressbar"
        aria-valuenow={readCount}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`Guides read: ${readCount} of ${total}`}
      >
        <span style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
