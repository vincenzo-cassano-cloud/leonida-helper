// ============================================================
// SITE SETTINGS - change the TODO values before going live
// ============================================================
export const site = {
  name: "Leonida HQ",
  tagline:
    "Unofficial GTA 6 guides and browser tools, written in clear English and kept up to date.",
  description:
    "Leonida HQ publishes unofficial GTA 6 guides and browser tools, written in clear English and kept up to date. Beginner guides, a progress tracker, a money planner and other free tools, with verified facts clearly separated from reported information.",
  // TODO: after buying your domain, set NEXT_PUBLIC_SITE_URL
  // in .env.local and in your Vercel project settings.
  // Until then, fall back to the confirmed live Vercel URL so
  // canonicals and the sitemap never point at example.com.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://leonida-helper.vercel.app",
  // TODO: put your real email here. This placeholder receives nothing.
  contactEmail: "TODO-change-me@example.com",
  lastUpdated: "12 December 2026",
};

// Byline used on guides and in structured data. This is the
// site's editorial team name, not an individual author.
export const author = "Leonida HQ Editorial Team";

export const disclaimerShort =
  "Leonida HQ is an unofficial fan guide. This site is not affiliated with, endorsed by, or sponsored by Rockstar Games or Take-Two Interactive, and it does not use their artwork, logos or screenshots. Grand Theft Auto, GTA and all other game names and trademarks belong to their respective owners.";
