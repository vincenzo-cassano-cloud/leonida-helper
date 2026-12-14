// Category hub data: slug, display name and an honest intro for
// each guide category. Intros describe what is actually in the
// category — no invented game detail, no hype.

export const categoryInfo = [
  {
    name: "Beginner",
    slug: "beginner",
    tagline: "Start calm, save often, enjoy the story",
    intro:
      "New to Leonida? These guides cover the first evenings: the confirmed facts, a first-week plan that does not overwhelm you, the mistakes almost every beginner makes, and the manual-save habit that quietly saves playthroughs. Everything here is spoiler-free by design, so you can read before you play without learning what happens next.",
  },
  {
    name: "Buying Guide",
    slug: "buying-guide",
    tagline: "Spend once, spend right",
    intro:
      "Consoles, editions, accessories, used hardware — the spending decisions around GTA 6, compared on total cost rather than sticker price. We label reported prices as reported, tell you when the cheaper option is honestly enough, and flag the fakes and too-good deals worth walking away from.",
  },
  {
    name: "Guide",
    slug: "guide",
    tagline: "Money, saves, storage and everyday play",
    intro:
      "The everyday systems guides: planning your money, rotating saves, managing storage and downloads, recording clips, and keeping a shared TV or a borrowed game from turning into an argument. Practical, dated, and written from the planning side — we never invent missions, locations or stats we cannot verify.",
  },
  {
    name: "Settings",
    slug: "settings",
    tagline: "A picture and sound setup that suits your room",
    intro:
      "Picture calibration, audio balance, subtitles, controller comfort and accessibility options. These guides start from your actual room — your TV, your headset, your hands — and give you sensible starting points to tweak, because your eyes and ears get the final vote.",
  },
  {
    name: "News & Safety",
    slug: "news-and-safety",
    tagline: "Patches, rumours and fake-download warnings",
    intro:
      "What changed in the latest reported patch, how to tell a real announcement from a recycled leak, and how to spot the fake PC downloads and APKs that circulate after every big launch. Verified facts and reported information are labelled separately, every time.",
  },
  {
    name: "Parents & Safety",
    slug: "parents-and-safety",
    tagline: "Age ratings, accounts and family agreements",
    intro:
      "For parents and for anyone sharing a console: what the age rating actually means, how to protect the account that holds your games and payment card, voice-chat privacy, and the family play agreements that prevent most arguments before they start.",
  },
  {
    name: "Completion",
    slug: "completion",
    tagline: "The long road to 100%, paced properly",
    intro:
      "Going for 100%? Plan it category by category, keep a journal so nothing slips, and pace yourself against real numbers instead of burning out at 80%. Pair these guides with the Progress Tracker and Completion Pace Calculator and the finish line gets a date.",
  },
  {
    name: "Exploration",
    slug: "exploration",
    tagline: "See Leonida properly, without a checklist headache",
    intro:
      "Free-roam with a bit of structure: how to explore a big map in passes, keep a map journal that future-you will thank you for, and discover places yourself instead of following a pin-by-pin route someone else made.",
  },
];

export function categoryBySlug(slug) {
  return categoryInfo.find((cat) => cat.slug === slug);
}

export function categorySlug(name) {
  const found = categoryInfo.find((cat) => cat.name === name);
  return found ? found.slug : name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
