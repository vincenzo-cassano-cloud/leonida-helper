// Guide Finder quiz data + scoring. Pure and deterministic:
// every answer adds points to real guide/tool slugs, the top
// three distinct guides and top tool win, and featured guides
// fill any gap so a result always has three guides. No answers
// leave the browser; a shareable result is just the answer ids
// in the URL query string.

export const QUESTIONS = [
  {
    id: "exp",
    question: "How much GTA have you played before?",
    options: [
      { id: "new", label: "Brand new — this is my first one" },
      { id: "some", label: "Some — I know the basics" },
      { id: "veteran", label: "Plenty — I know my way around" },
      { id: "returning", label: "Returning after a long break" },
    ],
  },
  {
    id: "goal",
    question: "What do you most want help with right now?",
    options: [
      { id: "story", label: "Starting the story without feeling lost" },
      { id: "money", label: "Making and keeping money in the game" },
      { id: "completion", label: "Going for 100% completion" },
      { id: "settings", label: "Settings, comfort and picture quality" },
      { id: "buying", label: "Buying the game, console or accessories" },
      { id: "safety", label: "Safety — for me or my family" },
      { id: "explore", label: "Exploring and taking great screenshots" },
    ],
  },
  {
    id: "time",
    question: "How long is a typical session for you?",
    options: [
      { id: "short", label: "Short — under half an hour" },
      { id: "hour", label: "About an hour" },
      { id: "long", label: "Long evenings" },
      { id: "weekend", label: "Weekend binges" },
    ],
  },
  {
    id: "concern",
    question: "What worries you most?",
    options: [
      { id: "spoilers", label: "Spoilers ruining the story" },
      { id: "progress", label: "Losing progress or missing things" },
      { id: "spending", label: "Spending money badly" },
      { id: "comfort", label: "Comfort — eyes, hands, motion sickness" },
      { id: "scams", label: "Scams, fake downloads and account safety" },
      { id: "setup", label: "My TV / monitor / download setup" },
    ],
  },
  {
    id: "platform",
    question: "Where will you play?",
    options: [
      { id: "ps5", label: "PS5" },
      { id: "xbox", label: "Xbox Series X|S" },
      { id: "deciding", label: "Still deciding what to buy" },
      { id: "pc", label: "Waiting for PC" },
    ],
  },
];

// Points per answer. Slugs must exist in lib/guides.js /
// lib/tools.js; the build-time check in the verification crawl
// plus the fallback below keep results honest if content moves.
const GUIDE_POINTS = {
  exp: {
    new: { "teaching-a-friend-to-play-guide": 2, "gta-6-start-here-roadmap": 5, "beginner-mistakes": 4, "first-week-play-plan": 4, "controls-beginner-tips": 3, "difficulty-settings-choosing-guide": 3 },
    some: { "manual-save-missables-guide": 3, "money-planning-guide": 3, "best-settings-general-guide": 2 },
    veteran: { "hundred-percent-planning": 3, "challenge-run-planning-guide": 3, "second-playthrough-planning": 3, "trophy-achievement-planning": 2 },
    returning: { "returning-after-a-break-guide": 5, "after-a-patch-checklist": 3, "patch-notes-hub": 3, "cloud-saves-and-backups-guide": 2 },
  },
  goal: {
    story: { "driving-confidence-tips": 2, "launch-week-time-off-planning": 3, "gta-6-start-here-roadmap": 4, "first-week-play-plan": 4, "spoiler-free-playing": 3, "manual-save-missables-guide": 2 },
    money: { "money-planning-guide": 6, "gaming-budget-journal": 2, "after-a-patch-checklist": 2 },
    completion: { "hundred-percent-planning": 6, "collectibles-planning": 4, "completionist-journal-method": 4, "trophy-achievement-planning": 3, "gaming-goals-2027-planning-guide": 2, "dropping-a-game-without-guilt-guide": 2 },
    settings: { "internet-speed-test-guide": 3, "controller-problems-troubleshooting": 3, "streaming-and-recording-setup-guide": 2, "tv-game-mode-and-input-lag-guide": 3, "playing-in-a-small-room-setup": 3, "room-lighting-and-screen-glare-guide": 3, "tv-stand-wall-mount-safety-guide": 2, "nat-type-and-router-checks-guide": 2, "best-settings-general-guide": 6, "tv-picture-calibration-guide": 3, "accessibility-comfort-settings": 3, "audio-headset-setup": 2, "hud-readability-guide": 3, "controller-drift-and-deadzone-guide": 2, "adaptive-controller-accessibility-guide": 3, "desk-cable-management-guide": 2, "aim-assist-and-camera-settings-guide": 3, "remote-play-setup-guide": 2, "console-rest-mode-and-downloads-guide": 3, "controller-cleaning-and-care-guide": 2, "tv-audio-delay-lip-sync-guide": 3, "moving-house-console-setup-guide": 2, "console-fan-noise-overheating-guide": 3, "controller-stick-tension-and-grips-guide": 3, "headset-mic-echo-fix-guide": 3, "projector-gaming-setup-guide": 2, "tv-overscan-screen-fit-guide": 2, "tv-bias-lighting-setup-guide": 2, "hdmi-arc-earc-soundbar-guide": 2, "gaming-room-acoustics-guide": 2, "controller-firmware-update-guide": 2, "subwoofer-placement-guide": 2, "router-placement-gaming-guide": 2, "left-handed-controller-remapping-guide": 2, "ethernet-cable-run-planning-guide": 2, "controller-thumbstick-wear-guide": 2 },
    buying: { "gift-guide-for-gamers": 3, "digital-vs-physical-copy-guide": 3, "lending-and-borrowing-games-safely": 2, "buying-a-second-controller-guide": 3, "standard-vs-ultimate-edition": 5, "ps5-vs-xbox-series-x-s": 4, "budget-gaming-setup": 3, "used-console-buying-checklist": 3, "headset-and-accessories-buying-guide": 2, "pre-order-or-wait-guide": 3, "refunds-and-returns-checklist": 2, "console-storage-expansion-buying-guide": 3, "hdmi-cable-buying-guide": 2, "soundbar-headset-tv-speakers-guide": 2, "disc-care-used-disc-checks-guide": 2, "extended-warranty-buying-guide": 3, "selling-old-console-data-wipe-guide": 2, "gaming-chair-buying-guide": 2, "console-subscription-value-guide": 3, "price-tracking-and-wishlist-guide": 3, "buying-games-abroad-region-guide": 3, "trading-in-games-timing-guide": 3, "holiday-gaming-time-planning-guide": 2, "monitor-arm-buying-safety-guide": 3, "wired-vs-wireless-controller-guide": 2, "boxing-day-gift-exchange-guide": 2, "capture-card-buying-guide": 2, "game-shelf-storage-guide": 2, "console-warranty-claim-guide": 2, "buying-used-accessories-checklist": 2 },
    safety: { "parental-controls-console-setup-guide": 4, "selling-old-console-data-wipe-guide": 3, "voice-chat-privacy-and-etiquette": 3, "parents-age-rating-safe-buying": 5, "account-online-safety": 4, "family-play-agreements": 3, "gift-card-and-account-scam-guide": 3, "streamer-privacy-and-safety-guide": 3, "playing-with-kids-in-the-room-guide": 4, "gta-6-christmas-update-snow-guide": 2, "gta-6-five-chapters-dlc-rumor-fact-check": 3, "screenshot-privacy-metadata-guide": 2, "moving-country-gaming-account-guide": 2, "account-recovery-codes-guide": 3 },
    explore: { "exploring-leonida-planning": 5, "photo-mode-composition-basics": 4, "screenshots-and-clips-guide": 4, "map-exploration-journal": 3, "vehicle-scanning-concept": 2, "slow-travel-exploration-guide": 3, "game-library-organisation-guide": 2, "organising-clips-and-photos-guide": 3, "clip-editing-workflow-guide": 2, "printing-game-screenshots-guide": 2 },
  },
  time: {
    short: { "short-session-play-guide": 6, "healthy-session-planning": 3, "manual-save-missables-guide": 2 },
    hour: { "first-week-play-plan": 3, "healthy-session-planning": 3, "completionist-journal-method": 2 },
    long: { "hundred-percent-planning": 2, "exploring-leonida-planning": 2, "healthy-session-planning": 2, "console-ventilation-and-dust-guide": 2 },
    weekend: { "travelling-with-your-console": 2, "hosting-a-game-night-guide": 3, "couch-play-etiquette": 3, "healthy-session-planning": 2 },
  },
  concern: {
    spoilers: { "spoiler-safe-social-media-muting-guide": 5, "spoiler-free-playing": 6, "screenshots-and-clips-guide": 2, "verifying-rumours-and-leaks": 3 },
    progress: { "console-data-transfer-guide": 4, "save-file-naming-and-version-notes": 3, "manual-save-missables-guide": 6, "cloud-saves-and-backups-guide": 4, "shared-tv-profiles-and-saves": 2, "session-notes-that-actually-help-guide": 3 },
    spending: { "money-planning-guide": 3, "budget-gaming-setup": 4, "standard-vs-ultimate-edition": 3, "gaming-budget-journal": 3 },
    comfort: { "accessibility-comfort-settings": 5, "motion-sickness-and-comfort-settings": 5, "controller-grip-and-comfort-ergonomics": 4, "subtitles-and-language-options": 2 },
    scams: { "account-online-safety": 5, "gift-card-and-account-scam-guide": 5, "pc-release-fake-download-warning": 4, "verifying-rumours-and-leaks": 2, "gta-6-five-chapters-dlc-rumor-fact-check": 3, "gta-6-christmas-update-snow-guide": 2 },
    setup: { "internet-speed-test-guide": 3, "console-power-protection-guide": 2, "tv-picture-calibration-guide": 4, "monitor-vs-tv-for-console-gaming": 4, "storage-download-management": 3, "slow-download-and-connection-fixes": 3, "wired-vs-wifi-download-setup": 2, "download-data-cap-planning": 3, "internet-outage-offline-play-guide": 3, "console-rest-mode-and-downloads-guide": 2 },
  },
  platform: {
    ps5: { "best-settings-general-guide": 2, "storage-download-management": 2, "controller-battery-and-charging-guide": 2 },
    xbox: { "best-settings-general-guide": 2, "storage-download-management": 2, "controller-battery-and-charging-guide": 2 },
    deciding: { "ps5-vs-xbox-series-x-s": 6, "standard-vs-ultimate-edition": 3, "budget-gaming-setup": 2 },
    pc: { "pc-release-fake-download-warning": 6, "verifying-rumours-and-leaks": 3, "account-online-safety": 2 },
  },
};

const TOOL_POINTS = {
  exp: {
    new: { "missable-checker": 3, "settings-wizard": 2 },
    some: { "money-planner": 2, "save-rotation": 2 },
    veteran: { "progress-tracker": 3, "completion-pace": 2 },
    returning: { "save-rotation": 3, "session-planner": 2 },
  },
  goal: {
    story: { "missable-checker": 4, "save-rotation": 3 },
    money: { "money-planner": 6, "budget-splitter": 3 },
    completion: { "progress-tracker": 6, "completion-pace": 4, "backlog-planner": 3 },
    settings: { "room-mode-calculator": 2, "acoustic-panel-coverage-calculator": 2, "bias-light-length-calculator": 2, "projector-throw-distance-calculator": 2, "capture-storage-estimator": 2, "speaker-placement-calculator": 2, "settings-wizard": 6, "viewing-distance-calculator": 3, "fps-frame-time-calculator": 3, "sensitivity-converter": 2, "hdmi-bandwidth-checker": 2, "field-of-view-calculator": 2, "resolution-ppi-calculator": 2 },
    buying: { "monitor-arm-load-checker": 2, "currency-price-converter": 3, "sale-discount-calculator": 3, "trade-in-value-estimator": 3, "warranty-expiry-planner": 3, "cost-per-hour-calculator": 4, "budget-splitter": 3, "storage-planner": 2, "subscription-cost-comparator": 3, "storage-price-per-gb-comparator": 3 },
    safety: { "missable-checker": 2, "save-rotation": 2 },
    explore: { "progress-tracker": 3, "session-planner": 2, "screenshot-print-size-calculator": 2 },
  },
  time: {
    short: { "session-planner": 5, "completion-pace": 2 },
    hour: { "session-planner": 3, "completion-pace": 2 },
    long: { "completion-pace": 3, "electricity-cost-calculator": 2, "backlog-planner": 2 },
    weekend: { "session-planner": 3, "electricity-cost-calculator": 2 },
  },
  concern: {
    spoilers: { "missable-checker": 2 },
    progress: { "save-rotation": 6, "missable-checker": 4 },
    spending: { "currency-price-converter": 2, "sale-discount-calculator": 3, "budget-splitter": 5, "cost-per-hour-calculator": 3, "subscription-cost-comparator": 3, "storage-price-per-gb-comparator": 2 },
    comfort: { "controller-battery-life-estimator": 2, "desk-space-planner": 2, "speaker-placement-calculator": 2, "controller-charge-time-calculator": 2, "settings-wizard": 4, "viewing-distance-calculator": 3, "monitor-height-calculator": 3, "chair-desk-ergonomics-calculator": 3, "safe-listening-calculator": 3, "field-of-view-calculator": 2 },
    scams: { "save-rotation": 2 },
    setup: { "capture-storage-estimator": 2, "desk-space-planner": 2, "monitor-arm-load-checker": 2, "download-estimator": 4, "storage-planner": 4, "viewing-distance-calculator": 3, "data-cap-planner": 3, "monitor-height-calculator": 3, "fps-frame-time-calculator": 2, "input-lag-budget-calculator": 3, "hdmi-bandwidth-checker": 2, "aspect-ratio-calculator": 2, "streaming-bitrate-calculator": 2, "cable-length-slack-calculator": 2, "controller-charge-time-calculator": 2, "ups-runtime-calculator": 3, "projector-throw-distance-calculator": 2, "bias-light-length-calculator": 2, "acoustic-panel-coverage-calculator": 2, "room-mode-calculator": 2 },
  },
  platform: {
    ps5: { "storage-planner": 2 },
    xbox: { "storage-planner": 2 },
    deciding: { "cost-per-hour-calculator": 3 },
    pc: { "download-estimator": 2 },
  },
};

const FALLBACK_GUIDES = [
  "gta-6-start-here-roadmap",
  "manual-save-missables-guide",
  "first-week-play-plan",
  "beginner-mistakes",
];
const FALLBACK_TOOL = "missable-checker";

export function isValidAnswers(answers) {
  if (!answers || typeof answers !== "object") return false;
  return QUESTIONS.every((q) =>
    q.options.some((option) => option.id === answers[q.id])
  );
}

// The goal answer is what the visitor actually asked for, so
// it counts double against the supporting answers.
const QUESTION_WEIGHTS = { goal: 2 };

function rank(pointsByQuestion, answers) {
  const totals = new Map();
  for (const question of QUESTIONS) {
    const weight = QUESTION_WEIGHTS[question.id] || 1;
    const points = pointsByQuestion[question.id]?.[answers[question.id]] || {};
    for (const [slug, value] of Object.entries(points)) {
      totals.set(slug, (totals.get(slug) || 0) + value * weight);
    }
  }
  return [...totals.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([slug]) => slug);
}

// answers -> { guideSlugs: [3 distinct], toolSlug }
export function recommend(answers) {
  const ranked = rank(GUIDE_POINTS, answers);
  const guideSlugs = [];
  for (const slug of [...ranked, ...FALLBACK_GUIDES]) {
    if (!guideSlugs.includes(slug)) guideSlugs.push(slug);
    if (guideSlugs.length === 3) break;
  }
  const toolSlug = rank(TOOL_POINTS, answers)[0] || FALLBACK_TOOL;
  return { guideSlugs, toolSlug };
}

export function answersToParams(answers) {
  const params = new URLSearchParams();
  for (const question of QUESTIONS) {
    if (answers[question.id]) params.set(question.id, answers[question.id]);
  }
  return params.toString();
}

export function answersFromParams(search) {
  const params = new URLSearchParams(search || "");
  const answers = {};
  for (const question of QUESTIONS) {
    const value = params.get(question.id);
    if (value) answers[question.id] = value;
  }
  return isValidAnswers(answers) ? answers : null;
}

export function answerLabel(questionId, optionId) {
  const question = QUESTIONS.find((q) => q.id === questionId);
  return question?.options.find((o) => o.id === optionId)?.label || optionId;
}
