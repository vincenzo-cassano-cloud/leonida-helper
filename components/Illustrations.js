import { useId } from "react";

// Neon Vice HQ original illustrations.
// Every scene below is drawn in code from simple geometric shapes:
// a sunset disc, a city skyline, palm silhouettes and one clear
// symbol per topic. No game artwork, logos, screenshots, stock
// photos or external files are used anywhere.

const PALETTES = {
  Beginner: ["#ffc53d", "#ff7a3d", "#ff5277"],
  "Buying Guide": ["#ffd166", "#ff8c42", "#e84393"],
  "Gameplay & Systems": ["#7ee8fa", "#53c7e8", "#4361ee"],
  "News & Safety": ["#a8e063", "#38b2ac", "#2b6cb0"],
  Settings: ["#c3a6ff", "#7c3aed", "#4361ee"],
  Completion: ["#ffe29a", "#e8b34b", "#d97706"],
  Exploration: ["#8affd1", "#19c2a6", "#0e7c86"],
  "Parents & Safety": ["#ffb3c6", "#ff6b8a", "#9d4edd"],
  default: ["#ffc53d", "#ff7a3d", "#ff2e7e"],
};

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

// One simple white line symbol per category, drawn on a 120x80 canvas.
function Symbol({ category }) {
  const stroke = "#ffffff";
  const common = {
    fill: "none",
    stroke,
    strokeWidth: 3,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  switch (category) {
    case "Beginner": // compass
      return (
        <g {...common}>
          <circle cx="60" cy="40" r="17" />
          <path d="M68 32 L63 45 L52 48 L57 35 Z" fill={stroke} stroke="none" opacity="0.92" />
          <circle cx="60" cy="40" r="2.4" fill="#0b0f17" stroke="none" />
        </g>
      );
    case "Buying Guide": // price tag
      return (
        <g {...common}>
          <path d="M42 24 h24 l14 14 -24 24 -14 -14 Z" />
          <circle cx="51" cy="33" r="3.4" />
          <path d="M58 50 l8 -8" />
        </g>
      );
    case "News & Safety": // shield with tick
      return (
        <g {...common}>
          <path d="M60 20 l16 6 v12 c0 11 -7 18 -16 22 c-9 -4 -16 -11 -16 -22 V26 Z" />
          <path d="M52 40 l6 6 l11 -12" />
        </g>
      );
    case "Settings": // sliders
      return (
        <g {...common}>
          <path d="M40 30 h40 M40 42 h40 M40 54 h40" />
          <circle cx="54" cy="30" r="4.5" fill="#0b0f17" />
          <circle cx="70" cy="42" r="4.5" fill="#0b0f17" />
          <circle cx="48" cy="54" r="4.5" fill="#0b0f17" />
        </g>
      );
    case "Completion": // flag on a pole
      return (
        <g {...common}>
          <path d="M46 62 V20" />
          <path d="M46 21 h28 l-7 8 l7 8 H46" fill={stroke} stroke="none" opacity="0.92" />
          <path d="M36 64 h28" />
        </g>
      );
    case "Exploration": // map pin
      return (
        <g {...common}>
          <path d="M60 62 c-11 -12 -17 -20 -17 -29 a17 17 0 1 1 34 0 c0 9 -6 17 -17 29 Z" />
          <circle cx="60" cy="33" r="6" />
        </g>
      );
    case "Parents & Safety": // house with heart
      return (
        <g {...common}>
          <path d="M38 42 L60 24 L82 42" />
          <path d="M45 38 v22 h30 V38" />
          <path d="M60 55 c-6 -5 -8 -8 -8 -11 a4.5 4.5 0 0 1 8 -3 a4.5 4.5 0 0 1 8 3 c0 3 -2 6 -8 11 Z" fill={stroke} stroke="none" opacity="0.92" />
        </g>
      );
    default: // Guide: open book / checklist
      return (
        <g {...common}>
          <path d="M60 28 c-6 -4 -14 -5 -20 -3 v32 c6 -2 14 -1 20 3 c6 -4 14 -5 20 -3 V25 c-6 -2 -14 -1 -20 3 Z" />
          <path d="M60 28 v32" />
          <path d="M47 35 h6 M47 43 h6 M67 35 h6 M67 43 h6" />
        </g>
      );
  }
}

export function CategoryArt({ category, title, className = "" }) {
  const palette = PALETTES[category] || PALETTES.default;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = `art-${slugify(category || "guide")}-${uid}`;
  const decorative = title === "";
  const label =
    title ||
    `Original Neon Vice HQ illustration for ${category || "guide"} articles: a sunset over a city skyline with palm trees`;
  return (
    <svg
      className={`category-art ${className}`.trim()}
      viewBox="0 0 120 80"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#172136" />
          <stop offset="1" stopColor="#0b0f17" />
        </linearGradient>
        <linearGradient id={`${id}-sun`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette[0]} />
          <stop offset="0.55" stopColor={palette[1]} />
          <stop offset="1" stopColor={palette[2]} />
        </linearGradient>
      </defs>
      <rect width="120" height="80" fill={`url(#${id}-sky)`} />
      <circle cx="60" cy="46" r="24" fill={`url(#${id}-sun)`} opacity="0.9" />
      <rect x="30" y="52" width="60" height="2.2" fill="#0b0f17" opacity="0.75" />
      <rect x="30" y="58" width="60" height="3" fill="#0b0f17" opacity="0.75" />
      {/* skyline */}
      <path
        d="M0 80 V58 h10 V48 h8 v10 h7 V42 h9 v16 h8 V52 h9 v-6 h8 v12 h9 V44 h8 v14 h9 V50 h8 v8 h9 V46 h8 v12 h10 v22 Z"
        fill="#0d1422"
      />
      {/* palms */}
      <g stroke="#05080f" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <path d="M14 80 c.4 -8 -.6 -14 -3.4 -19" />
        <path d="M10.6 61 c-3.6 -3.4 -8 -4.2 -11 -2.6 M10.6 61 c-.8 -4.6 -4 -7.4 -7.6 -8.4 M10.6 61 c1 -4.4 4.2 -7 8 -8 M10.6 61 c3.6 -2.6 8 -2.6 11 0" />
        <path d="M107 80 c-.4 -8 .6 -14 3.4 -19" />
        <path d="M110.4 61 c3.6 -3.4 8 -4.2 11 -2.6 M110.4 61 c.8 -4.6 4 -7.4 7.6 -8.4 M110.4 61 c-1 -4.4 -4.2 -7 -8 -8 M110.4 61 c-3.6 -2.6 -8 -2.6 -11 0" />
      </g>
      <Symbol category={category} />
    </svg>
  );
}

// Wide hero scene: sunset, skyline, palms, road and map pins.
export function HeroArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 560 380"
      role="img"
      aria-label="Original Neon Vice HQ illustration: a neon sunset over a coastal city skyline with palm trees, a road and map pins"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2540" />
          <stop offset="0.6" stopColor="#141c30" />
          <stop offset="1" stopColor="#0b0f17" />
        </linearGradient>
        <linearGradient id="hero-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffc53d" />
          <stop offset="0.5" stopColor="#ff7a3d" />
          <stop offset="1" stopColor="#ff2e7e" />
        </linearGradient>
        <linearGradient id="hero-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#123a4d" />
          <stop offset="1" stopColor="#0b0f17" />
        </linearGradient>
      </defs>
      <rect width="560" height="380" fill="url(#hero-sky)" />
      {/* stars */}
      <g fill="#e9edf5">
        <circle cx="60" cy="42" r="1.8" opacity="0.8" />
        <circle cx="150" cy="26" r="1.4" opacity="0.6" />
        <circle cx="430" cy="36" r="1.8" opacity="0.8" />
        <circle cx="505" cy="70" r="1.4" opacity="0.6" />
        <circle cx="350" cy="20" r="1.3" opacity="0.5" />
        <circle cx="95" cy="95" r="1.3" opacity="0.5" />
      </g>
      <circle cx="280" cy="215" r="118" fill="url(#hero-sun)" />
      <g fill="#141c30">
        <rect x="150" y="238" width="260" height="6" opacity="0.85" />
        <rect x="150" y="256" width="260" height="8" opacity="0.85" />
        <rect x="150" y="278" width="260" height="11" opacity="0.9" />
      </g>
      {/* skyline */}
      <path
        d="M0 380 V268 h34 v-34 h26 v34 h22 V218 h30 v50 h26 v-26 h30 v-18 h26 v44 h30 V232 h26 v36 h30 v-30 h26 v30 h30 V224 h26 v44 h30 v-24 h26 v24 h34 v112 Z"
        fill="#0d1422"
      />
      {/* lit windows */}
      <g fill="#e8b34b" opacity="0.85">
        <rect x="42" y="246" width="5" height="7" />
        <rect x="112" y="232" width="5" height="7" />
        <rect x="196" y="252" width="5" height="7" />
        <rect x="300" y="246" width="5" height="7" />
        <rect x="392" y="238" width="5" height="7" />
        <rect x="478" y="256" width="5" height="7" />
        <rect x="150" y="262" width="5" height="7" />
        <rect x="438" y="268" width="5" height="7" />
      </g>
      {/* sea / road foreground */}
      <rect y="330" width="560" height="50" fill="url(#hero-sea)" />
      <path d="M238 380 L272 330 h16 L322 380 Z" fill="#0a0e16" />
      <path d="M280 380 L280 336" stroke="#e8b34b" strokeWidth="3" strokeDasharray="8 7" />
      <g stroke="#53c7e8" strokeWidth="2.4" strokeLinecap="round" opacity="0.7">
        <path d="M40 348 h70 M70 364 h90 M400 350 h80 M380 366 h60" />
      </g>
      {/* palms */}
      <g stroke="#05080f" strokeLinecap="round" fill="none">
        <path d="M52 380 c2 -34 -2 -58 -12 -78" strokeWidth="7" />
        <g strokeWidth="5">
          <path d="M40 302 c-14 -13 -30 -16 -44 -10" />
          <path d="M40 302 c-3 -17 -14 -28 -28 -32" />
          <path d="M40 302 c4 -17 16 -27 31 -30" />
          <path d="M40 302 c14 -10 30 -10 42 -1" />
        </g>
        <path d="M512 380 c-2 -34 2 -58 12 -78" strokeWidth="7" />
        <g strokeWidth="5">
          <path d="M524 302 c14 -13 30 -16 44 -10" />
          <path d="M524 302 c3 -17 14 -28 28 -32" />
          <path d="M524 302 c-4 -17 -16 -27 -31 -30" />
          <path d="M524 302 c-14 -10 -30 -10 -42 -1" />
        </g>
      </g>
      {/* map pins */}
      <g>
        <path d="M132 196 c-13 -15 -20 -23 -20 -33 a20 20 0 1 1 40 0 c0 10 -7 18 -20 33 Z" fill="#53c7e8" />
        <circle cx="132" cy="163" r="7.5" fill="#0b0f17" />
        <path d="M438 168 c-10 -12 -16 -19 -16 -27 a16 16 0 1 1 32 0 c0 8 -6 15 -16 27 Z" fill="#ff6b8a" />
        <circle cx="438" cy="141" r="6" fill="#0b0f17" />
      </g>
    </svg>
  );
}

// Small original line icons for the browser tools.
export function ToolIcon({ slug }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.4,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  const paths = {
    "progress-tracker": (
      <g {...common}>
        <rect x="10" y="8" width="28" height="32" rx="3" />
        <path d="M17 18 l4 4 l7 -8 M17 32 l4 4 l7 -8" />
      </g>
    ),
    "missable-checker": (
      <g {...common}>
        <path d="M24 6 l14 5 v10 c0 9 -6 15 -14 19 c-8 -4 -14 -10 -14 -19 V11 Z" />
        <path d="M24 16 v10 M24 32 v.5" />
      </g>
    ),
    "money-planner": (
      <g {...common}>
        <rect x="12" y="6" width="24" height="36" rx="3" />
        <path d="M17 14 h14 M17 24 h.5 M24 24 h.5 M31 24 h.5 M17 31 h.5 M24 31 h.5 M31 31 h.5" />
      </g>
    ),
    "cheat-practice": (
      <g {...common}>
        <path d="M14 18 h20 a8 8 0 0 1 8 8 c0 5 -4 8 -8 7 l-4 -3 H18 l-4 3 c-4 1 -8 -2 -8 -7 a8 8 0 0 1 8 -8 Z" />
        <path d="M16 24 v6 M13 27 h6" />
        <circle cx="31" cy="24" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="36" cy="29" r="1.6" fill="currentColor" stroke="none" />
      </g>
    ),
    "settings-wizard": (
      <g {...common}>
        <path d="M10 16 h28 M10 24 h28 M10 32 h28" />
        <circle cx="19" cy="16" r="3.6" fill="#121a29" />
        <circle cx="30" cy="24" r="3.6" fill="#121a29" />
        <circle cx="16" cy="32" r="3.6" fill="#121a29" />
      </g>
    ),
    "session-planner": (
      <g {...common}>
        <rect x="9" y="11" width="30" height="28" rx="3" />
        <path d="M9 20 h30 M17 7 v8 M31 7 v8" />
        <circle cx="24" cy="30" r="5" />
        <path d="M24 27 v3 l2 2" />
      </g>
    ),
    "save-rotation": (
      <g {...common}>
        <path d="M13 8 h18 l6 6 v26 H13 Z" />
        <path d="M18 8 v10 h13 V8 M18 40 V29 h14 v11" />
      </g>
    ),
    "budget-splitter": (
      <g {...common}>
        <circle cx="24" cy="24" r="15" />
        <path d="M24 24 V9 M24 24 l13 7 M24 24 l-11 10" />
      </g>
    ),
    "completion-pace": (
      <g {...common}>
        <path d="M10 38 a16 16 0 0 1 28 0" />
        <path d="M24 36 L33 22" />
        <circle cx="24" cy="36" r="2.6" fill="currentColor" stroke="none" />
      </g>
    ),
    "download-estimator": (
      <g {...common}>
        <path d="M24 8 v20 M15 20 l9 9 l9 -9" />
        <path d="M10 34 v6 h28 v-6" />
      </g>
    ),
    "electricity-cost-calculator": (
      <g {...common}>
        <path d="M27 6 L14 27 h9 L20 42 L35 20 h-9 Z" />
      </g>
    ),
    "cost-per-hour-calculator": (
      <g {...common}>
        <circle cx="24" cy="24" r="16" />
        <path d="M24 14 v20 M30 18 c-1.6 -1.8 -4 -2.6 -6 -2.6 c-3.4 0 -6 2 -6 4.6 c0 6.4 12 3.4 12 9 c0 2.6 -2.6 4.6 -6 4.6 c-2.2 0 -4.6 -1 -6 -2.8" />
      </g>
    ),
    "viewing-distance-calculator": (
      <g {...common}>
        <rect x="7" y="10" width="34" height="22" rx="2" />
        <path d="M18 40 h12 M24 32 v8 M12 38 l-3 4 M36 38 l3 4" />
      </g>
    ),
    "data-cap-planner": (
      <g {...common}>
        <path d="M10 36 a15 15 0 0 1 28 0" />
        <path d="M14 36 h20" />
        <path d="M24 36 L31 24" />
        <circle cx="24" cy="36" r="2.4" fill="currentColor" stroke="none" />
      </g>
    ),
    "storage-planner": (
      <g {...common}>
        <rect x="8" y="14" width="32" height="20" rx="4" />
        <path d="M14 24 h12" />
        <circle cx="33" cy="24" r="2" fill="currentColor" stroke="none" />
      </g>
    ),
    "sensitivity-converter": (
      <g {...common}>
        <rect x="15" y="7" width="18" height="34" rx="9" />
        <path d="M24 13 v7" />
        <path d="M8 24 h4 M36 24 h4" />
      </g>
    ),
    "fps-frame-time-calculator": (
      <g {...common}>
        <path d="M8 36 L18 36 L22 18 L28 40 L32 28 L40 28" />
        <path d="M8 10 h32" />
      </g>
    ),
    "screen-size-comparison-calculator": (
      <g {...common}>
        <rect x="6" y="18" width="20" height="14" rx="2" />
        <rect x="20" y="8" width="22" height="16" rx="2" />
        <path d="M10 38 h10 M30 38 h8" />
      </g>
    ),
    "monitor-height-calculator": (
      <g {...common}>
        <rect x="9" y="8" width="30" height="20" rx="2" />
        <path d="M24 28 v6 M15 40 h18 M15 40 v-6 M33 40 v-6" />
        <path d="M5 14 v20 M3 18 l2 -4 l2 4 M3 30 l2 4 l2 -4" />
      </g>
    ),
    "aspect-ratio-calculator": (
      <g {...common}>
        <rect x="6" y="13" width="36" height="22" rx="2" />
        <path d="M6 27 h36 M18 13 v22" />
      </g>
    ),
    "resolution-ppi-calculator": (
      <g {...common}>
        <rect x="8" y="8" width="32" height="32" rx="2" />
        <path d="M8 19 h32 M8 30 h32 M19 8 v32 M30 8 v32" />
      </g>
    ),
    "streaming-bitrate-calculator": (
      <g {...common}>
        <circle cx="24" cy="34" r="3" fill="currentColor" stroke="none" />
        <path d="M15 27 a13 13 0 0 1 18 0 M10 20 a20 20 0 0 1 28 0 M24 34 L34 12" />
      </g>
    ),
    "safe-listening-calculator": (
      <g {...common}>
        <path d="M12 30 v-6 a12 12 0 0 1 24 0 v6" />
        <rect x="8" y="28" width="8" height="12" rx="3" />
        <rect x="32" y="28" width="8" height="12" rx="3" />
      </g>
    ),
    "hdmi-bandwidth-checker": (
      <g {...common}>
        <rect x="7" y="18" width="34" height="12" rx="3" />
        <path d="M14 24 h.5 M20 24 h.5 M26 24 h.5 M32 24 h.5 M17 30 v6 M31 30 v6" />
      </g>
    ),
    "subscription-cost-comparator": (
      <g {...common}>
        <rect x="9" y="11" width="30" height="28" rx="3" />
        <path d="M9 20 h30 M17 7 v8 M31 7 v8 M16 31 l5 -4 l4 3 l7 -6" />
      </g>
    ),
    "storage-price-per-gb-comparator": (
      <g {...common}>
        <path d="M10 14 h18 l10 10 v16 a2 2 0 0 1 -2 2 H12 a2 2 0 0 1 -2 -2 Z" />
        <circle cx="18" cy="22" r="2.4" />
        <path d="M18 34 h14" />
      </g>
    ),
    "input-lag-budget-calculator": (
      <g {...common}>
        <circle cx="24" cy="27" r="14" />
        <path d="M24 19 v8 l6 4 M19 7 h10 M24 7 v6" />
      </g>
    ),
    "field-of-view-calculator": (
      <g {...common}>
        <path d="M24 38 L8 12 M24 38 L40 12" />
        <path d="M12 20 a18 18 0 0 1 24 0" />
        <circle cx="24" cy="38" r="2.4" fill="currentColor" stroke="none" />
      </g>
    ),
    "chair-desk-ergonomics-calculator": (
      <g {...common}>
        <path d="M14 8 v16 h16 M14 24 h18 v6 M18 30 v10 M14 40 h14" />
        <path d="M34 24 h8 M38 24 v16" />
      </g>
    ),
    "cable-length-slack-calculator": (
      <g {...common}>
        <path d="M8 12 h18 a8 8 0 0 1 0 16 H20 a8 8 0 0 0 0 16 h20" />
        <circle cx="8" cy="12" r="2.4" fill="currentColor" stroke="none" />
        <circle cx="40" cy="44" r="2.4" fill="currentColor" stroke="none" />
      </g>
    ),
    "backlog-planner": (
      <g {...common}>
        <path d="M10 40 h28 M14 40 V22 h6 v18 M24 40 V14 h6 v26 M34 40 V27 h6 v13" />
        <path d="M12 10 l8 4 l7 -6 l9 5" />
      </g>
    ),
    "warranty-expiry-planner": (
      <g {...common}>
        <path d="M24 6 l14 5 v12 c0 9 -6 15 -14 19 c-8 -4 -14 -10 -14 -19 V11 Z" />
        <path d="M17 24 l5 5 l9 -10" />
      </g>
    ),
    "trade-in-value-estimator": (
      <g {...common}>
        <path d="M10 16 h24 M28 9 l7 7 -7 7" />
        <path d="M38 34 H14 M20 27 l-7 7 7 7" />
      </g>
    ),
    "sale-discount-calculator": (
      <g {...common}>
        <path d="M8 8 h16 l16 16 -16 16 L8 24 Z" />
        <circle cx="16" cy="16" r="2.6" />
        <path d="M30 20 L20 30" />
      </g>
    ),
    "controller-charge-time-calculator": (
      <g {...common}>
        <rect x="6" y="16" width="32" height="16" rx="3" />
        <path d="M42 21 v6" />
        <path d="M24 19 l-5 6 h5 l-3 5" />
      </g>
    ),
    "ups-runtime-calculator": (
      <g {...common}>
        <rect x="8" y="10" width="32" height="28" rx="3" />
        <path d="M26 15 l-7 10 h6 l-3 8 8 -11 h-6 Z" />
      </g>
    ),
    "capture-storage-estimator": (
      <g {...common}>
        <rect x="7" y="13" width="26" height="22" rx="3" /><path d="M33 21 l8-5 v18 l-8-5" /><circle cx="20" cy="24" r="5" />
      </g>
    ),
    "desk-space-planner": (
      <g {...common}>
        <path d="M6 16 h36 M10 16 v18 M38 16 v18" /><rect x="17" y="7" width="14" height="9" rx="1" /><path d="M15 24 h18" />
      </g>
    ),
    "speaker-placement-calculator": (
      <g {...common}>
        <path d="M10 18 v12 h6 l10 8 V10 L16 18 Z" /><path d="M32 17 q6 7 0 14 M37 13 q9 11 0 22" />
      </g>
    ),
    "monitor-arm-load-checker": (
      <g {...common}>
        <path d="M10 40 h18 M19 40 V24 l14-8" /><rect x="30" y="8" width="13" height="16" rx="2" /><circle cx="19" cy="24" r="2.4" />
      </g>
    ),
    "currency-price-converter": (
      <g {...common}>
        <circle cx="24" cy="24" r="17" /><path d="M7 24 h34 M24 7 q8 8 0 34 M24 7 q-8 8 0 34" />
      </g>
    ),
    "controller-battery-life-estimator": (
      <g {...common}>
        <rect x="6" y="17" width="30" height="15" rx="3" /><path d="M40 22 v5 M11 22 v5 M17 22 v5 M23 22 v5" />
      </g>
    ),
    "projector-throw-distance-calculator": (
      <g {...common}>
        <rect x="5" y="19" width="13" height="10" rx="2" /><path d="M18 21 L41 12 v24 L18 27 M11 29 v6 M7 35 h9" />
      </g>
    ),
    "bias-light-length-calculator": (
      <g {...common}>
        <rect x="13" y="11" width="22" height="17" rx="2" /><path d="M8 8 h32 M8 32 h32 M5 14 v12 M43 14 v12 M19 35 h10" />
      </g>
    ),
    "acoustic-panel-coverage-calculator": (
      <g {...common}>
        <rect x="7" y="8" width="15" height="15" rx="2" /><rect x="26" y="8" width="15" height="15" rx="2" /><rect x="7" y="27" width="15" height="13" rx="2" /><path d="M30 34 q4-4 8 0 M29 38 q5-5 10 0" />
      </g>
    ),
    "room-mode-calculator": (
      <g {...common}>
        <rect x="6" y="9" width="36" height="30" rx="2" /><path d="M13 24 q3-7 6 0 t6 0 t6 0 t6 0 M13 33 h22" />
      </g>
    ),
    "screenshot-print-size-calculator": (
      <g {...common}>
        <rect x="8" y="6" width="32" height="36" rx="2" /><circle cx="17" cy="16" r="3" /><path d="M10 36 l9-9 6 6 5-5 8 8 M14 42 h20" />
      </g>
    ),
  };
  return (
    <svg
      className="tool-icon"
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      {paths[slug] || paths["progress-tracker"]}
    </svg>
  );
}
