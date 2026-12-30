// ============================================================
// GUIDES EXTRA P - daily batch, 23 December 2026.
// Original English writing only. General advice and verified
// facts only; nothing invented about missions, codes or stats.
// ============================================================

export const guidesExtraP = [
  {
    slug: "tv-audio-delay-lip-sync-guide",
    title: "GTA 6 Audio Delay: Fix Lip-Sync Lag",
    description: "Voices arriving a beat after lips move can ruin a cutscene. Here's how to track down TV audio delay and fix it without buying new kit.",
    category: "Settings", published: "23 December 2026", updated: "23 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "First, work out which way the delay runs", body: [
        "Lip-sync problems come in two flavours, and they need opposite fixes. Either the sound arrives late, so you hear a door slam after it has already shut, or the picture is behind and the voice starts before the mouth moves. Sit through one dialogue-heavy scene and watch a single speaker rather than the whole screen. It sounds obvious, but plenty of people spend an evening adjusting the wrong direction.",
        "Cutscenes are the honest test. Gameplay hides small delays because your own button presses fill the gaps, while a close-up conversation shows every millisecond. If the sync feels fine in a film on the same TV but off in the game, the console's audio output settings move to the top of the suspect list. If everything on that input drifts, blame the TV or soundbar chain instead."] },
      { heading: "The usual culprits, in order", body: [
        "Bluetooth is suspect number one. Wireless headphones and speakers add delay by design, and some add a lot. Plug in a wired headset for five minutes — our [audio and headset setup guide](/guides/audio-headset-setup) covers the basics — and see whether the problem vanishes. If it does, you have your answer, and the fix is either a wire or accepting the lag for casual play.",
        "Next, look at how sound travels. A console feeding a TV, which then feeds a soundbar over ARC or optical, gives the signal two chances to dawdle. Where your kit allows it, try the console straight into the soundbar or receiver, or switch the TV's digital audio output between PCM and pass-through and listen for a change. Our [soundbar, headset or TV speakers guide](/guides/soundbar-headset-tv-speakers-guide) explains what each route does to the signal."] },
      { heading: "Use the delay controls you already own", body: [
        "Most TVs and soundbars hide an audio delay or lip-sync slider in their sound settings, usually measured in milliseconds. It only ever delays sound further, which fixes the case where audio arrives early. Nudge it in small steps — 20 ms at a time — and replay the same short scene after each change. Big jumps just swap one annoyance for another.",
        "If sound is the latecomer, delay sliders cannot help; you need to remove processing instead. Turn off surround virtualisation, night modes and other audio effects on the TV, and check whether game mode is actually on for that input, since picture processing delays the image in ways that confuse the whole comparison. Our [TV game mode and input lag guide](/guides/tv-game-mode-and-input-lag-guide) walks through those switches, and the [Input Lag Budget Calculator](/tools/input-lag-budget-calculator) helps you see where the milliseconds pile up."] },
      { heading: "A five-minute routine that settles it", body: [
        "Pick one short cutscene you can replay. Test wired headphones first, then TV speakers alone, then your full setup, changing one thing at a time and writing down what you hear. That little table tells you exactly which link in the chain is slow, which beats guessing and randomly toggling settings at midnight.",
        "Accept that perfect sync on every device may not happen — Bluetooth in particular has a floor you cannot tune away. Aim for dialogue that stops distracting you, save the settings, and get back to Leonida. If voices still drift only in one game and nowhere else, check for a patch before blaming your TV; our [after a patch checklist](/guides/after-a-patch-checklist) covers what to retest after an update."] },
    ],
    tips: ["Work out whether sound or picture is late before changing anything.", "Test wired headphones to rule Bluetooth in or out.", "Audio delay sliders only fix sound that arrives early.", "Change one setting at a time and replay the same scene.", "Turn off audio effects and check game mode on that input."],
    faqs: [
      { q: "Why is dialogue out of sync only in cutscenes?", a: "Gameplay masks small delays because you are busy playing. Close-up conversations expose them, so cutscenes are where a delay that was always there finally becomes noticeable." },
      { q: "Can a new HDMI cable fix audio delay?", a: "Rarely. Delay usually comes from Bluetooth, audio processing or the route through a TV to a soundbar, not the cable. Test those first before spending money; our HDMI cable buying guide explains when a cable genuinely matters." },
      { q: "What delay is actually noticeable?", a: "Many people start noticing lip-sync errors somewhere around a few tens of milliseconds, but it varies by person and scene. Trust your own eyes on a dialogue scene rather than chasing a number." },
    ],
    related: ["soundbar-headset-tv-speakers-guide", "audio-headset-setup", "tv-game-mode-and-input-lag-guide", "hdmi-arc-earc-soundbar-guide"],
    sources: [{ label: "PlayStation (official support)", url: "https://www.playstation.com/" }, { label: "Xbox (official support)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "moving-house-console-setup-guide",
    title: "Moving House? Set Up Your Console Well",
    description: "A house move is when consoles get dropped, cables vanish and saves go missing. Here's a calm order for packing, protecting and rebuilding your setup.",
    category: "Settings", published: "23 December 2026", updated: "23 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Before anything goes in a box", body: [
        "Start with your saves, not the hardware. Check that cloud saves are switched on and actually synced, then make one manual save in each game you care about. Our [cloud saves and backups guide](/guides/cloud-saves-and-backups-guide) explains how to confirm a sync rather than assume one. A console can be replaced; two hundred hours of progress cannot.",
        "Photograph the back of your setup before unplugging anything. Which HDMI port, which cable runs to the soundbar, where the network cable goes — thirty seconds with a phone camera saves an hour of squinting behind a TV in the new place. Label both ends of each cable with tape while you are at it. Future you, tired and surrounded by boxes, will be grateful."] },
      { heading: "Packing so nothing arrives broken", body: [
        "Consoles travel best in their original box, but a sturdy box with the machine wrapped in a towel or bubble wrap does fine. Keep it flat, keep it with you in the car if you can, and never let it ride loose where heavier boxes can slide into it. Discs come out first — a disc left in the drive during a bumpy move is asking for trouble, and our [disc care guide](/guides/disc-care-used-disc-checks-guide) has the handling basics.",
        "Controllers, cables and the power lead go in one clearly labelled bag or small box, not scattered across three rooms' worth of packing. The classic moving-day misery is a console on the floor, a TV on the stand, and the one HDMI cable that fits buried in a box marked 'kitchen misc'. Our [travelling with your console guide](/guides/travelling-with-your-console) has more on protecting kit in transit."] },
      { heading: "Setting up in the new room", body: [
        "Resist plugging everything in the moment the TV lands. Decide where the console will live first: somewhere with open air around it, not sealed in a cabinet, and close enough to the router that a cable is realistic if the Wi-Fi turns out weak. Our [console ventilation and dust guide](/guides/console-ventilation-and-dust-guide) covers clearances, and the [Cable Length & Slack Calculator](/tools/cable-length-slack-calculator) stops you buying a cable that is five centimetres too short.",
        "Once it powers on, expect a queue of updates — the console may have missed weeks of patches while packed. Let those finish before judging download speeds or picture quality, and re-check the TV's game mode on the new input, because settings often belong to the port, not the screen. If downloads crawl in the new place, our [wired vs Wi-Fi download setup guide](/guides/wired-vs-wifi-download-setup) helps you decide whether a cable run is worth it."] },
      { heading: "The first evening back", body: [
        "Keep the first session short and simple. Sign in, confirm your library and saves are where they should be, load one familiar game and check it feels right — controller paired, sound coming from the right speakers, picture not stretched. Small problems are easier to fix before you have settled in for a four-hour story session.",
        "Then stop tinkering. A new room changes light, seating distance and sound, so give yourself a few evenings before deciding the TV needs replacing or the setup needs rebuilding. Half of what feels wrong on night one is just unfamiliarity. The other half, our [small room gaming setup guide](/guides/playing-in-a-small-room-setup) can probably help with."] },
    ],
    tips: ["Sync cloud saves and make manual saves before packing.", "Photograph the back of the setup and label both cable ends.", "Take discs out of the drive before the console travels.", "Keep console, controllers and cables in one labelled place.", "Re-check game mode on the new TV input after setup."],
    faqs: [
      { q: "Should I factory reset my console before moving?", a: "No — a reset is for selling or giving the console away. For a move, just make sure saves are backed up and the machine is packed safely; resetting only creates setup work at the other end." },
      { q: "Is it safe to leave a disc in the console while moving?", a: "Take it out. A disc can shift or get scratched if the console is knocked in transit, and removing it takes five seconds." },
      { q: "Why is everything updating when I switch on in the new house?", a: "The console was offline while packed, so patches queued up. Let them finish, ideally wired or in rest mode, before judging speeds or starting a big session." },
    ],
    related: ["travelling-with-your-console", "cloud-saves-and-backups-guide", "desk-cable-management-guide"],
    sources: [{ label: "PlayStation (official support)", url: "https://www.playstation.com/" }, { label: "Xbox (official support)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "trading-in-games-timing-guide",
    title: "Trading In Games: Timing That Pays",
    description: "Trade-in values fall fast, then sometimes bounce back. Here's how to judge when to trade a finished game, sell it yourself, or just keep it.",
    category: "Buying Guide", published: "23 December 2026", updated: "23 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Values fall off a cliff, then level out", body: [
        "A new release trades in for its best price in the first few weeks, while shops still have buyers queueing for used copies. After that the value slides, sometimes weekly, until it settles at a low floor where it can sit for years. The practical lesson is uncomfortable: if you know you will not replay a game, the shelf is the most expensive place to keep it.",
        "That does not mean rushing to finish everything. Trading a game you are still enjoying to chase a few extra pounds or dollars is false economy. The decision point is honest: finished, unlikely to return, and no one in the house wants it. At that moment, sooner beats later almost every time. Our [Trade-In Value Estimator](/tools/trade-in-value-estimator) gives a rough range to sanity-check a shop's offer against."] },
      { heading: "Trade, sell, or keep?", body: [
        "Trading in is the low-effort option: walk in, walk out with credit. Selling privately usually pays more but costs you listing photos, messages, postage and the occasional time-waster. Keeping the game costs nothing today and preserves the option of a replay or lending it to a friend — our [lending and borrowing games guide](/guides/lending-and-borrowing-games-safely) covers doing that without losing the disc forever.",
        "A useful rule of thumb: if the private-sale price is only slightly above the trade-in offer, trade and save the hassle. If it is double, the extra effort earns real money. Digital games, of course, cannot be traded at all, which belongs in the maths before you buy — our [digital vs physical copy guide](/guides/digital-vs-physical-copy-guide) weighs that properly."] },
      { heading: "Small things that protect the price", body: [
        "Condition is money. Keep the case, keep the cover art undamaged, and keep the disc surface clean; some shops knock value off for missing cases or heavily marked discs, and a few refuse them outright. Our [disc care and used disc checks guide](/guides/disc-care-used-disc-checks-guide) shows what buyers look for, which is exactly what trade-in staff check too.",
        "Watch for trade-in bonus events, where shops add a percentage on top for a limited window, often around big releases. If you have a stack of finished games and no urgent need for the credit, waiting for one of those windows can beat trading piecemeal. Just do not wait so long that the base values fall further than the bonus adds. The [Sale Discount Calculator](/tools/sale-discount-calculator) helps you see what a percentage bonus is really worth in cash."] },
      { heading: "Credit is not cash", body: [
        "Trade-in credit usually spends only in that shop, and sometimes expires. That is fine if you were going to buy your next game there anyway, and quietly costly if it nudges you into a full-price purchase you would have bought cheaper elsewhere. Compare the all-in picture: credit value here versus the same game discounted somewhere else, which our [price tracking and wishlist guide](/guides/price-tracking-and-wishlist-guide) helps you keep an eye on.",
        "Finally, keep a simple record of what you traded and what you got. It takes a minute, and over a year it shows whether your buying habits actually cost what you think they do. Our [gaming budget journal guide](/guides/gaming-budget-journal) is built for exactly that kind of honest bookkeeping."] },
    ],
    tips: ["Finished and won't replay? Sooner beats later for trade-in value.", "Private sales pay more but cost time and postage.", "Case, cover and clean disc protect the offer.", "Bonus trade-in windows can beat trading piecemeal.", "Credit only counts if you'd shop there anyway."],
    faqs: [
      { q: "When is a game worth the most as a trade-in?", a: "Usually in the first few weeks after release, while demand for used copies is highest. Values then fall until they reach a low floor. If you have finished and will not replay, trading sooner generally pays better." },
      { q: "Is selling privately always better than trading in?", a: "It usually pays more in cash, but you spend time listing, messaging and posting. If the difference is small, trading in is often the sensible choice; if it is large, selling earns its keep." },
      { q: "Can I trade in a digital game?", a: "Generally no. Digital licences are tied to your account and cannot be resold or traded, which is worth factoring in before choosing digital over a disc." },
    ],
    related: ["price-tracking-and-wishlist-guide", "digital-vs-physical-copy-guide", "gaming-budget-journal"],
    sources: [{ label: "PlayStation (official store)", url: "https://www.playstation.com/" }, { label: "Xbox (official store)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "console-fan-noise-overheating-guide",
    title: "Console Fan Loud or Hot? Start Here",
    description: "A console that suddenly sounds like a hairdryer is telling you something. Here's how to tell normal fan noise from a real overheating problem.",
    category: "Settings", published: "23 December 2026", updated: "23 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Loud is not always wrong", body: [
        "Modern consoles work hard, and fans spin up under load — a busy city scene will always sound different from a menu screen. What matters is change. If your machine was quiet last month and roars now in the same game, something has shifted: dust, placement, a warmer room, or a patch that asks more of the hardware.",
        "Heat warnings are the clear line. If the console itself pops up an overheating message or shuts down to protect itself, believe it and stop playing until you have changed something. That is not a suggestion to negotiate with. Everything below is about finding the cause before it gets that far."] },
      { heading: "Placement fixes more than people expect", body: [
        "The most common culprit is embarrassingly simple: the console cannot breathe. Closed cabinets, a machine pushed flat against a wall, another hot device stacked on top, vents facing into carpet — all of these trap heat and send the fan into overdrive. Pull the console into open air for one session and listen. If it calms down, you have found your problem for free.",
        "Our [console ventilation and dust guide](/guides/console-ventilation-and-dust-guide) covers clearances and orientation in detail, and the [playing in a small room guide](/guides/playing-in-a-small-room-setup) helps when space is genuinely tight. While you are back there, check the power setup too — a console on a overloaded strip in a hot corner has two problems, and our [console power protection guide](/guides/console-power-protection-guide) plus the new [UPS Runtime Calculator](/tools/ups-runtime-calculator) cover that side of things."] },
      { heading: "Dust, and how to deal with it safely", body: [
        "Dust is the slow cause. It settles on vents and filters, insulation builds up, and the fan works harder every month to move the same air. Switch the console fully off, unplug it, and wipe vents with a dry microfibre cloth; a soft brush helps lift dust out of grilles. Keep liquids well away from the machine.",
        "Be careful with compressed air and opening the case. Blasting air can spin fans faster than they are built for, and opening a console can void a warranty you still need. If your model has removable panels designed for cleaning, the manufacturer's own instructions are the ones to follow — not a random video. If it is under warranty and still overheating after basic cleaning, that is a support call, not a screwdriver project."] },
      { heading: "When it is the game, not the console", body: [
        "Some scenes simply ask more of the hardware, and some patches change performance in either direction. If the fan only roars in one title or one area, test another game for ten minutes before assuming the worst. Our [after a patch checklist](/guides/after-a-patch-checklist) includes retesting performance after updates, which is exactly this situation.",
        "Rest mode deserves a mention too: a console downloading overnight in a closed cabinet is still making heat. If mornings find the cabinet warm and the fan audible, give it air or change the routine — our [rest mode and downloads guide](/guides/console-rest-mode-and-downloads-guide) balances convenience against exactly this. And if the noise is new, loud and paired with shutdowns after you have fixed placement and dust, stop guessing and contact the manufacturer's support while the warranty lasts."] },
    ],
    tips: ["Judge fan noise by change, not by absolute loudness.", "An overheating warning means stop and fix placement first.", "Open air for one session is the cheapest diagnostic there is.", "Clean vents dry, unplugged, and don't open a warrantied case.", "Test another game before blaming the hardware."],
    faqs: [
      { q: "Is a loud console fan normal?", a: "Some fan noise under load is normal. A sudden increase in the same games, heat warnings or shutdowns are not, and usually point to blocked airflow, dust or a warmer placement." },
      { q: "Can I use compressed air to clean my console?", a: "Carefully, if at all. It can spin fans too fast and push dust deeper. A dry cloth and soft brush on the vents, with the console off and unplugged, is the safer routine; follow the manufacturer's guidance for your model." },
      { q: "Should I open the console to clean inside?", a: "Only if the manufacturer designs it for that and your warranty allows it. Otherwise, opening the case can void cover you may need if the overheating turns out to be a fault." },
    ],
    related: ["console-ventilation-and-dust-guide", "console-rest-mode-and-downloads-guide", "console-power-protection-guide"],
    sources: [{ label: "PlayStation (official support)", url: "https://www.playstation.com/" }, { label: "Xbox (official support)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "holiday-gaming-time-planning-guide",
    title: "Holiday Gaming Time Without the Guilt",
    description: "Days off, family everywhere and a huge game calling. Here's how to plan holiday sessions you'll enjoy, without vanishing on the people around you.",
    category: "Beginner", published: "23 December 2026", updated: "23 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "The holiday trap", body: [
        "Holidays promise endless gaming time and deliver something else: relatives, meals at odd hours, a TV everyone wants, and the vague guilt of disappearing for six hours while other people wash up. Players either play almost nothing and feel cheated, or binge and feel selfish. Neither is necessary. A little planning turns stolen hours into agreed ones.",
        "Start by being honest about the shape of your days. Which mornings are genuinely free? Which evenings belong to family? Two planned sessions you can relax into beat a whole day of half-playing with one ear on the door. Our [session planner](/tools/session-planner) turns a rough hours target into a weekly shape, which works just as well for a holiday week."] },
      { heading: "Agree it out loud", body: [
        "The conversation is easier than people fear. Tell the household when you would like to play, ask what they need from you, and trade fairly — you take the morning washing-up, the evening is yours. Our [family play agreements guide](/guides/family-play-agreements) covers setting this up for an adult-rated game, and the [couch play etiquette guide](/guides/couch-play-etiquette) handles sharing the screen when others want in.",
        "If kids are around, plan for that rather than hoping. An adult-rated game and a curious seven-year-old need a door, a later hour, or a different game for that slot. Our [playing with kids in the room guide](/guides/playing-with-kids-in-the-room-guide) works through the options without the lecture."] },
      { heading: "Make short sessions count", body: [
        "Holiday gaming often arrives in scraps: forty minutes here, an hour there. That is plenty if you decide beforehand what the session is for — one mission, a drive around a new area, clearing a few map markers. Our [short session play guide](/guides/short-session-play-guide) is built for exactly this, and a manual save at the end of each scrap means no progress rides on autosave timing.",
        "Keep a small note of where you left off and what you meant to do next. It sounds fussy; it saves the first ten minutes of every session, which over a holiday week is a whole extra evening of actual play. The [completionist journal method](/guides/completionist-journal-method) scales down to a single notebook page just fine."] },
      { heading: "Protect the rest of the holiday", body: [
        "Sleep is the first casualty of holiday gaming and the one that makes everything else worse. A 2 a.m. finish followed by a family breakfast is a debt you pay all day. Our [healthy session planning guide](/guides/healthy-session-planning) has the break and sleep basics, and they matter more, not less, when the days are unstructured.",
        "Finally, let some of it go. You will not finish a huge open-world game in one holiday week, and trying turns a treat into homework. Pick a satisfying stopping point, enjoy reaching it, and leave the rest for January evenings. The game will keep. The people in the next room are the part with an expiry date."] },
    ],
    tips: ["Plan two real sessions instead of stealing guilty hours.", "Agree gaming time out loud and trade chores fairly.", "Decide each short session's job before you sit down.", "Manual-save at the end of every scrap of play.", "Guard sleep; a 2 a.m. finish taxes the whole next day."],
    faqs: [
      { q: "How do I game during holidays without annoying family?", a: "Agree the times out loud, trade chores fairly, and keep sessions to the slots you promised. Planned time reads as fair; disappearing reads as selfish, even for the same number of hours." },
      { q: "Are short sessions worth it in a big open-world game?", a: "Yes, if each one has a job: one mission, one area, a few markers. Decide before you sit down, manual-save at the end, and note what is next so the following session starts instantly." },
      { q: "Should I try to finish the game over the holidays?", a: "Only if the maths genuinely works without wrecking sleep or family time. A satisfying stopping point you enjoy beats a rushed finish you resent." },
    ],
    related: ["healthy-session-planning", "family-play-agreements", "short-session-play-guide", "gta-6-christmas-update-snow-guide"],
    sources: [{ label: "PlayStation (official store)", url: "https://www.playstation.com/" }, { label: "Xbox (official store)", url: "https://www.xbox.com/" }],
  },
];
