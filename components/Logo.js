import { useId } from "react";

// Neon Vice HQ original logo: neon sunset disc with stripe cuts, a palm
// silhouette and horizon lines inside a rounded midnight tile.
// Pure inline SVG, no external assets.
export default function Logo({ size = 44, className = "" }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg
      className={`brand-logo ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`hq-sun-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffc53d" />
          <stop offset="0.55" stopColor="#ff7a3d" />
          <stop offset="1" stopColor="#ff2e7e" />
        </linearGradient>
        <linearGradient id={`hq-ring-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff2e7e" />
          <stop offset="0.55" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#19e3ff" />
        </linearGradient>
        <clipPath id={`hq-clip-${uid}`}>
          <rect x="2" y="2" width="60" height="60" rx="15" />
        </clipPath>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="15" fill="#0a0620" />
      <g clipPath={`url(#hq-clip-${uid})`}>
        <circle cx="32" cy="34" r="17" fill={`url(#hq-sun-${uid})`} />
        {/* retro stripe cuts across the lower sun */}
        <rect x="12" y="38" width="40" height="2.4" fill="#0a0620" />
        <rect x="12" y="43" width="40" height="3.2" fill="#0a0620" />
        <rect x="12" y="49" width="40" height="4" fill="#0a0620" />
        {/* palm silhouette */}
        <path
          d="M44 56c.6-7-.4-13-3-18"
          fill="none"
          stroke="#05030f"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M41 38c-4-4-9-5-13-3M41 38c-1-5-5-8-9-9M41 38c1-5 5-8 9-9M41 38c4-3 9-3 12 0M41 38c-5-1-9 1-11 4"
          fill="none"
          stroke="#05030f"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* horizon lines */}
        <path
          d="M9 56h26M13 60h18"
          stroke="#19e3ff"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.9"
        />
      </g>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="15"
        fill="none"
        stroke={`url(#hq-ring-${uid})`}
        strokeWidth="2.6"
      />
    </svg>
  );
}
