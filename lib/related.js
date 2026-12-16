// Internal-linking map: which tools genuinely help each guide
// category, and which guides genuinely help each tool. Kept honest
// and specific so links help readers instead of stuffing keywords.

export const toolsForCategory = {
  Beginner: ["session-planner", "save-rotation", "progress-tracker"],
  "Buying Guide": ["budget-splitter", "storage-planner", "cost-per-hour-calculator"],
  "Gameplay & Systems": ["money-planner", "progress-tracker", "save-rotation", "data-cap-planner"],
  "News & Safety": ["missable-checker", "download-estimator"],
  Settings: ["settings-wizard", "viewing-distance-calculator", "fps-frame-time-calculator", "sensitivity-converter", "monitor-height-calculator"],
  Completion: ["progress-tracker", "completion-pace", "session-planner"],
  Exploration: ["progress-tracker", "viewing-distance-calculator"],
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
};
