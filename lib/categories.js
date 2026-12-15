// Category hub data: slug, display name, hub heading, meta
// description and an honest intro for each guide category.
// Intros describe what is actually in the category — no invented
// game detail, no hype. `heading` exists so hubs never render
// awkward names like "Guide Guides"; `metaDescription` is written
// per category (140-160 chars) instead of templated.

export const categoryInfo = [
  {
    name: "Beginner",
    slug: "beginner",
    heading: "Beginner Guides",
    tagline: "Start calm, save often, enjoy the story",
    metaDescription:
      "New to GTA 6? Start with the beginner roadmap, first-week plan, controls, manual saves and the mistakes almost every new player makes in Leonida.",
    intro:
      "New to Leonida? These guides cover the first evenings: the confirmed facts, a first-week plan that does not overwhelm you, the mistakes almost every beginner makes, and the manual-save habit that quietly saves playthroughs. Everything here is spoiler-free by design, so you can read before you play without learning what happens next. Start with the roadmap if you have not begun, or the first-week plan if you are a few sessions in and already feel behind. You are probably not behind. The game is big, and the calm route through it is also the fast one.",
  },
  {
    name: "Buying Guide",
    slug: "buying-guide",
    heading: "Buying Guides",
    tagline: "Spend once, spend right",
    metaDescription:
      "GTA 6 buying guides: PS5 vs Xbox, Standard vs Ultimate edition, used consoles, headsets and budget setups, compared on total cost rather than hype.",
    intro:
      "Consoles, editions, accessories, used hardware — the spending decisions around GTA 6, compared on total cost rather than sticker price. We label reported prices as reported, tell you when the cheaper option is honestly enough, and flag the fakes and too-good deals worth walking away from. A console decision is really a five-year decision about controllers, subscriptions, storage and where your friends play, so these guides add up the whole bill before recommending anything. If a deal needs your account password or payment outside an official store, it is not a deal.",
  },
  {
    name: "Gameplay & Systems",
    slug: "gameplay-systems",
    heading: "Gameplay & Systems Guides",
    tagline: "Money, saves, storage and everyday play",
    metaDescription:
      "Everyday GTA 6 systems explained: money planning, save slots, storage, downloads, clips, collectibles pacing and the habits that keep progress safe.",
    intro:
      "The everyday systems guides: planning your money, rotating saves, managing storage and downloads, recording clips, and keeping a shared TV or a borrowed game from turning into an argument. Practical, dated, and written from the planning side — we never invent missions, locations or stats we cannot verify. Most progress is not lost to a hard mission; it is lost to an overwritten save, a full drive at the wrong moment, or a balance spent in the wrong order. These guides are the boring habits that stop that happening, written so you can set them up in one sitting.",
  },
  {
    name: "Settings",
    slug: "settings",
    heading: "Settings Guides",
    tagline: "A picture and sound setup that suits your room",
    metaDescription:
      "GTA 6 settings guides for TV picture, audio, subtitles, controller comfort and accessibility, with sensible starting points for your room and screen.",
    intro:
      "Picture calibration, audio balance, subtitles, controller comfort and accessibility options. These guides start from your actual room — your TV, your headset, your hands — and give you sensible starting points to tweak, because your eyes and ears get the final vote. There is no single best settings list that survives contact with a bright living room, a small monitor and a sleeping household, so we explain what each option actually changes and how to test it in a minute. Change one thing at a time, play for ten minutes, then decide.",
  },
  {
    name: "News & Safety",
    slug: "news-and-safety",
    heading: "News & Safety Guides",
    tagline: "Patches, rumours and fake-download warnings",
    metaDescription:
      "GTA 6 news and safety: patch notes, rumour checks, fake PC download and APK warnings, and how to tell verified facts from recycled leaks.",
    intro:
      "What changed in the latest reported patch, how to tell a real announcement from a recycled leak, and how to spot the fake PC downloads and APKs that circulate after every big launch. Verified facts and reported information are labelled separately, every time. Launch months produce a flood of confident nonsense: old screenshots with new captions, prices nobody has announced, downloads that install anything except a game. These guides give you the checks we run ourselves before believing a claim, plus what to do if you already clicked.",
  },
  {
    name: "Parents & Safety",
    slug: "parents-and-safety",
    heading: "Parents & Safety Guides",
    tagline: "Age ratings, accounts and family agreements",
    metaDescription:
      "For parents and shared consoles: GTA 6 age rating, account and voice-chat safety, family play agreements and protecting games and payment cards.",
    intro:
      "For parents and for anyone sharing a console: what the age rating actually means, how to protect the account that holds your games and payment card, voice-chat privacy, and the family play agreements that prevent most arguments before they start. None of this needs technical skill. It needs ten calm minutes before the first session: separate profiles, a PIN on purchases, two-factor authentication, and a shared understanding of when the TV is whose. Set it up once and the console mostly looks after itself.",
  },
  {
    name: "Completion",
    slug: "completion",
    heading: "Completion Guides",
    tagline: "The long road to 100%, paced properly",
    metaDescription:
      "Going for 100% in GTA 6? Plan collectibles, trophies and challenge runs category by category, pace the grind and keep a journal that prevents backtracking.",
    intro:
      "Going for 100%? Plan it category by category, keep a journal so nothing slips, and pace yourself against real numbers instead of burning out at 80%. Pair these guides with the Progress Tracker and Completion Pace Calculator and the finish line gets a date. The secret is unglamorous: small, finished categories beat one giant vague list, and notes you write today are worth more than memory in three weeks. We cover the method, not invented locations, so the discoveries stay yours.",
  },
  {
    name: "Exploration",
    slug: "exploration",
    heading: "Exploration Guides",
    tagline: "See Leonida properly, without a checklist headache",
    metaDescription:
      "Explore Leonida with a plan: map passes, exploration journals and free-roam structure that helps you discover Vice City yourself, without spoiler routes.",
    intro:
      "Free-roam with a bit of structure: how to explore a big map in passes, keep a map journal that future-you will thank you for, and discover places yourself instead of following a pin-by-pin route someone else made. Leonida rewards wandering, but pure wandering repeats the same three streets while whole districts wait. A light plan — one area per session, notes on what you found, story and exploration alternating — turns drifting into progress without turning play into homework.",
  },
];

export function categoryBySlug(slug) {
  return categoryInfo.find((cat) => cat.slug === slug);
}

export function categorySlug(name) {
  const found = categoryInfo.find((cat) => cat.name === name);
  return found ? found.slug : name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
