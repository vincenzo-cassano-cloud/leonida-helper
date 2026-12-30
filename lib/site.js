// ============================================================
// SITE SETTINGS
// ============================================================
export const site = {
  name: "Neon Vice HQ",
  tagline:
    "Your neon-lit headquarters for unofficial GTA 6 guides and free browser tools, written in clear English.",
  // Kept near 155 characters: this is the homepage meta/OG
  // description, the manifest description and the RSS channel
  // description, so it must not run long.
  description:
    "Unofficial GTA 6 guides and free browser tools in clear English: beginner help, money and save planning, settings, safety and a progress tracker.",
  // After buying your domain, set NEXT_PUBLIC_SITE_URL in
  // .env.local and in your Vercel project settings. Until then,
  // fall back to the confirmed live Vercel URL so canonicals and
  // the sitemap never point at a placeholder domain. Any trailing
  // slash is stripped once, here, so every URL built from site.url
  // has the same form.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://leonida-helper.vercel.app").replace(/\/$/, ""),
  // Public contact email shown on the Contact page (owner chose
  // this connected Gmail on 2026-12-16; inbox is monitored and
  // replies are drafted for the owner's approval).
  contactEmail: "the.real.zaib0@gmail.com",
  // Bump this on every content batch so the homepage date always
  // matches the newest guide/tool date (caught stale on 2026-12-20:
  // homepage said 18 Dec while 19 Dec guides were live).
  lastUpdated: "30 December 2026",
  // Trust/legal pages carry their own reviewed date so a content
  // update never falsely claims the legal text was re-reviewed.
  legalReviewed: "15 December 2026",
};

// Byline used on guides and in structured data. This is the
// site's editorial team name, not an individual author.
export const author = "Neon Vice HQ Editorial Team";

export const disclaimerShort =
  "Neon Vice HQ is an unofficial fan guide. This site is not affiliated with, endorsed by, or sponsored by Rockstar Games or Take-Two Interactive, and it does not use their artwork, logos or screenshots. Grand Theft Auto, GTA and all other game names and trademarks belong to their respective owners.";
