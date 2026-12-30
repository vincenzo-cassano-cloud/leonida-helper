// Internal-linking map: which tools genuinely help each guide
// category, and which guides genuinely help each tool. Kept honest
// and specific so links help readers instead of stuffing keywords.

export const toolsForCategory = {
  Beginner: ["session-planner", "save-rotation", "progress-tracker"],
  "Buying Guide": ["budget-splitter", "storage-planner", "cost-per-hour-calculator", "screen-size-comparison-calculator", "subscription-cost-comparator", "storage-price-per-gb-comparator", "resolution-ppi-calculator", "warranty-expiry-planner", "trade-in-value-estimator", "sale-discount-calculator", "currency-price-converter"],
  "Gameplay & Systems": ["money-planner", "progress-tracker", "save-rotation", "data-cap-planner"],
  "News & Safety": ["missable-checker", "download-estimator"],
  Settings: ["settings-wizard", "viewing-distance-calculator", "fps-frame-time-calculator", "sensitivity-converter", "monitor-height-calculator", "screen-size-comparison-calculator", "aspect-ratio-calculator", "resolution-ppi-calculator", "hdmi-bandwidth-checker", "input-lag-budget-calculator", "field-of-view-calculator", "safe-listening-calculator", "chair-desk-ergonomics-calculator", "cable-length-slack-calculator", "controller-charge-time-calculator", "ups-runtime-calculator", "monitor-arm-load-checker", "capture-storage-estimator", "desk-space-planner", "speaker-placement-calculator", "controller-battery-life-estimator", "projector-throw-distance-calculator", "bias-light-length-calculator", "acoustic-panel-coverage-calculator", "room-mode-calculator", "screenshot-print-size-calculator"],
  Completion: ["progress-tracker", "completion-pace", "session-planner", "backlog-planner"],
  Exploration: ["progress-tracker", "viewing-distance-calculator", "screenshot-print-size-calculator"],
  "Parents & Safety": ["settings-wizard", "save-rotation"],
};

export const guidesForTool = {
  "progress-tracker": [
    "hundred-percent-planning",
    "collectibles-planning",
    "completionist-journal-method",
  ],
  "missable-checker": [
    "manual-save-missables-guide",
    "cloud-saves-and-backups-guide",
    "beginner-mistakes",
  ],
  "money-planner": [
    "money-planning-guide",
    "budget-gaming-setup",
    "standard-vs-ultimate-edition",
  ],
  "cheat-practice": [
    "controls-beginner-tips",
    "driving-confidence-tips",
    "pc-release-fake-download-warning",
  ],
  "settings-wizard": [
    "best-settings-general-guide",
    "tv-picture-calibration-guide",
    "accessibility-comfort-settings",
  ],
  "session-planner": [
    "first-week-play-plan",
    "healthy-session-planning",
    "returning-after-a-break-guide",
  ],
  "save-rotation": [
    "manual-save-missables-guide",
    "cloud-saves-and-backups-guide",
    "second-playthrough-planning",
  ],
  "budget-splitter": [
    "money-planning-guide",
    "budget-gaming-setup",
    "digital-vs-physical-copy-guide",
  ],
  "completion-pace": [
    "hundred-percent-planning",
    "trophy-achievement-planning",
    "completionist-journal-method",
  ],
  "download-estimator": [
    "storage-download-management",
    "slow-download-and-connection-fixes",
    "wired-vs-wifi-download-setup",
  ],
  "storage-planner": [
    "storage-download-management",
    "digital-vs-physical-copy-guide",
    "used-console-buying-checklist",
  ],
  "electricity-cost-calculator": [
    "gaming-budget-journal",
    "budget-gaming-setup",
    "healthy-session-planning",
  ],
  "viewing-distance-calculator": [
    "monitor-vs-tv-for-console-gaming",
    "motion-sickness-and-comfort-settings",
    "tv-picture-calibration-guide",
  ],
  "cost-per-hour-calculator": [
    "gaming-budget-journal",
    "standard-vs-ultimate-edition",
    "lending-and-borrowing-games-safely",
  ],
  "data-cap-planner": [
    "download-data-cap-planning",
    "storage-download-management",
    "slow-download-and-connection-fixes",
  ],
  "sensitivity-converter": [
    "controls-beginner-tips",
    "accessibility-comfort-settings",
    "best-settings-general-guide",
  ],
  "fps-frame-time-calculator": [
    "best-settings-general-guide",
    "tv-picture-calibration-guide",
    "monitor-vs-tv-for-console-gaming",
  ],
  "monitor-height-calculator": [
    "monitor-vs-tv-for-console-gaming",
    "controller-grip-and-comfort-ergonomics",
    "motion-sickness-and-comfort-settings",
  ],
  "screen-size-comparison-calculator": [
    "monitor-vs-tv-for-console-gaming",
    "playing-in-a-small-room-setup",
    "tv-picture-calibration-guide",
  ],
  "aspect-ratio-calculator": [
    "tv-picture-calibration-guide",
    "screenshots-and-clips-guide",
    "monitor-vs-tv-for-console-gaming",
  ],
  "resolution-ppi-calculator": [
    "monitor-vs-tv-for-console-gaming",
    "best-settings-general-guide",
    "playing-in-a-small-room-setup",
  ],
  "streaming-bitrate-calculator": [
    "streaming-and-recording-setup-guide",
    "wired-vs-wifi-download-setup",
    "download-data-cap-planning",
  ],
  "safe-listening-calculator": [
    "audio-headset-setup",
    "accessibility-comfort-settings",
    "healthy-session-planning",
  ],
  "hdmi-bandwidth-checker": [
    "tv-game-mode-and-input-lag-guide",
    "tv-picture-calibration-guide",
    "monitor-vs-tv-for-console-gaming",
  ],
  "subscription-cost-comparator": [
    "gaming-budget-journal",
    "budget-gaming-setup",
    "standard-vs-ultimate-edition",
  ],
  "storage-price-per-gb-comparator": [
    "storage-download-management",
    "used-console-buying-checklist",
    "budget-gaming-setup",
  ],
  "input-lag-budget-calculator": [
    "tv-game-mode-and-input-lag-guide",
    "controller-drift-and-deadzone-guide",
    "best-settings-general-guide",
  ],
  "field-of-view-calculator": [
    "motion-sickness-and-comfort-settings",
    "playing-in-a-small-room-setup",
    "monitor-vs-tv-for-console-gaming",
  ],
  "chair-desk-ergonomics-calculator": [
    "controller-grip-and-comfort-ergonomics",
    "healthy-session-planning",
    "playing-in-a-small-room-setup",
  ],
  "cable-length-slack-calculator": [
    "tv-stand-wall-mount-safety-guide",
    "nat-type-and-router-checks-guide",
    "playing-in-a-small-room-setup",
  ],
  "warranty-expiry-planner": [
    "extended-warranty-buying-guide",
    "used-console-buying-checklist",
    "refunds-and-returns-checklist",
  ],
  "trade-in-value-estimator": [
    "selling-old-console-data-wipe-guide",
    "used-console-buying-checklist",
    "extended-warranty-buying-guide",
  ],
  "sale-discount-calculator": [
    "price-tracking-and-wishlist-guide",
    "gaming-budget-journal",
    "pre-order-or-wait-guide",
  ],
  "backlog-planner": [
    "hundred-percent-planning",
    "returning-after-a-break-guide",
    "healthy-session-planning",
  ],
  "controller-charge-time-calculator": [
    "controller-battery-and-charging-guide",
    "controller-cleaning-and-care-guide",
    "buying-a-second-controller-guide",
  ],
  "ups-runtime-calculator": [
    "console-power-protection-guide",
    "internet-outage-offline-play-guide",
    "console-fan-noise-overheating-guide",
  ],
  "capture-storage-estimator": [
    "screenshots-and-clips-guide",
    "storage-download-management",
    "console-storage-expansion-buying-guide",
  ],
  "desk-space-planner": [
    "playing-in-a-small-room-setup",
    "desk-cable-management-guide",
    "monitor-vs-tv-for-console-gaming",
  ],
  "speaker-placement-calculator": [
    "soundbar-headset-tv-speakers-guide",
    "audio-headset-setup",
    "tv-audio-delay-lip-sync-guide",
  ],
  "monitor-arm-load-checker": [
    "monitor-arm-buying-safety-guide",
    "desk-cable-management-guide",
    "tv-stand-wall-mount-safety-guide",
    "playing-in-a-small-room-setup",
  ],
  "currency-price-converter": [
    "buying-games-abroad-region-guide",
    "gift-card-and-account-scam-guide",
    "standard-vs-ultimate-edition",
  ],
  "controller-battery-life-estimator": [
    "controller-battery-and-charging-guide",
    "buying-a-second-controller-guide",
    "controller-stick-tension-and-grips-guide",
  ],
  "projector-throw-distance-calculator": [
    "projector-gaming-setup-guide",
    "monitor-vs-tv-for-console-gaming",
    "room-lighting-and-screen-glare-guide",
  ],
  "bias-light-length-calculator": [
    "tv-bias-lighting-setup-guide",
    "room-lighting-and-screen-glare-guide",
    "tv-picture-calibration-guide",
  ],
  "acoustic-panel-coverage-calculator": [
    "gaming-room-acoustics-guide",
    "soundbar-headset-tv-speakers-guide",
    "audio-headset-setup",
  ],
  "room-mode-calculator": [
    "subwoofer-placement-guide",
    "gaming-room-acoustics-guide",
    "soundbar-headset-tv-speakers-guide",
  ],
  "screenshot-print-size-calculator": [
    "printing-game-screenshots-guide",
    "photo-mode-composition-basics",
    "screenshots-and-clips-guide",
  ],
};
