// Internal-linking map: which tools genuinely help each guide
// category, and which guides genuinely help each tool. Kept honest
// and specific so links help readers instead of stuffing keywords.

export const toolsForCategory = {
  Beginner: ["session-planner", "save-rotation", "cheat-practice"],
  "Buying Guide": ["budget-splitter", "storage-planner", "cost-per-hour-calculator"],
  Guide: ["progress-tracker", "money-planner", "electricity-cost-calculator"],
  "News & Safety": ["missable-checker", "save-rotation"],
  Settings: ["settings-wizard", "download-estimator"],
  Completion: ["progress-tracker", "completion-pace", "session-planner"],
  Exploration: ["progress-tracker", "session-planner"],
  "Parents & Safety": ["session-planner", "settings-wizard"],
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
  "cost-per-hour-calculator": [
    "gaming-budget-journal",
    "standard-vs-ultimate-edition",
    "lending-and-borrowing-games-safely",
  ],
};
