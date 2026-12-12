"use client";

import { useEffect, useMemo, useState } from "react";

function describeDuration(totalSeconds) {
  const rounded = Math.round(totalSeconds);
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor((rounded % 3600) / 60);
  const seconds = rounded % 60;

  const parts = [];
  if (hours > 0) parts.push(`${hours} ${hours === 1 ? "hour" : "hours"}`);
  if (minutes > 0) {
    parts.push(`${minutes} ${minutes === 1 ? "minute" : "minutes"}`);
  }
  if (hours === 0 && minutes === 0) {
    parts.push(`${Math.max(seconds, 1)} ${seconds === 1 ? "second" : "seconds"}`);
  } else if (hours === 0 && seconds > 0) {
    parts.push(`${seconds} ${seconds === 1 ? "second" : "seconds"}`);
  }
  return parts.join(" and ");
}

export default function DownloadEstimator() {
  const [sizeGb, setSizeGb] = useState("50");
  const [speedMbps, setSpeedMbps] = useState("100");
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(new Date());
  }, []);

  const result = useMemo(() => {
    if (sizeGb.trim() === "" || speedMbps.trim() === "") {
      return { empty: true };
    }

    const size = Number(sizeGb);
    const speed = Number(speedMbps);

    if (Number.isNaN(size) || Number.isNaN(speed)) {
      return { error: "Please enter numbers only in both boxes." };
    }
    if (size <= 0) {
      return {
        error: "Enter a download size above zero, in gigabytes (GB).",
      };
    }
    if (speed <= 0) {
      return {
        error:
          "Enter your connection speed above zero, in megabits per second (Mbps). You can find it with a speed test or on your internet plan.",
      };
    }
    if (size > 10000) {
      return {
        error:
          "That is over 10,000 GB (10 terabytes) — larger than almost any home drive. Check whether the size was shown in MB instead of GB.",
      };
    }
    if (speed > 100000) {
      return {
        error:
          "That is over 100,000 Mbps, which is faster than home connections get. Check whether your speed was shown in MB/s or Gbps instead.",
      };
    }

    // 1 GB is about 8,000 megabits, so time in seconds = GB x 8,000 / Mbps.
    const totalSeconds = (size * 8000) / speed;
    const finishTime = now ? new Date(now.getTime() + totalSeconds * 1000) : null;

    return { totalSeconds, finishTime };
  }, [sizeGb, speedMbps, now]);

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="download-size">Download size (GB)</label>
          <input
            id="download-size"
            type="number"
            min="0"
            step="0.1"
            inputMode="decimal"
            value={sizeGb}
            onChange={(e) => setSizeGb(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="download-speed">Connection speed (Mbps)</label>
          <input
            id="download-speed"
            type="number"
            min="0"
            step="1"
            inputMode="decimal"
            value={speedMbps}
            onChange={(e) => setSpeedMbps(e.target.value)}
          />
        </div>
      </div>

      <div className="result-box" aria-live="polite">
        {result.empty && (
          <p>
            Enter the download size shown on your console or store page, and
            your connection speed in Mbps. Note that Mbps (megabits) is not
            the same as MB/s (megabytes) — if your speed is shown in MB/s,
            multiply it by 8 first.
          </p>
        )}
        {result.error && <p>{result.error}</p>}
        {result.totalSeconds && (
          <>
            <p>
              At a steady speed, this download would take about{" "}
              <strong>{describeDuration(result.totalSeconds)}</strong>.
            </p>
            {result.finishTime ? (
              <p>
                Starting now, it would finish at about{" "}
                <strong>
                  {new Intl.DateTimeFormat("en-GB", {
                    hour: "numeric",
                    minute: "2-digit",
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  }).format(result.finishTime)}
                </strong>
                .
              </p>
            ) : (
              <p className="muted">Working out the finish time…</p>
            )}
            <p className="muted">
              Real speeds vary: other people using the connection, Wi-Fi
              quality, server load and updates installing at the same time
              can all make the download slower than this estimate. Treat it
              as a best-case guide and allow extra time.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
