// ============================================================
// GUIDES EXTRA V - daily batch, 28 December 2026.
// Original English writing only. General advice and verified
// facts only; nothing invented about missions, codes or stats.
// ============================================================

export const guidesExtraV = [
  {
    slug: "subwoofer-placement-guide",
    title: "Subwoofer Placement: Stop the Boom",
    description: "Bass that booms in one seat and vanishes in another is usually a placement problem, not a broken sub. Here is how to find a spot that behaves.",
    category: "Settings", published: "28 December 2026", updated: "28 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Why the corner is lying to you", body: [
        "Corners make bass louder. That sounds like a win until you notice it is louder in the worst way — one note thumps, the next disappears, and dialogue gets a woolly blanket thrown over it. Walls reinforce low frequencies, and a corner has three surfaces doing the reinforcing at once. If your sub lives in a corner because the cable reached and the floor space was free, you have probably been listening to the room more than the soundtrack.",
        "Try this quick test. Play a scene you know well, then walk slowly around the room. If the bass swells near walls and thins out in the middle, nothing is broken. Low notes are long, rooms are small, and the two argue with each other. Our [gaming room acoustics guide](/guides/gaming-room-acoustics-guide) explains the reflection side of that argument; this one is about where the box sits."] },
      { heading: "The sub crawl, without the dignity loss", body: [
        "The classic trick sounds daft and works anyway. Put the subwoofer where you normally sit — on the sofa if it is stable, or on the floor right in front of your seat — and play something bassy on repeat. Then crawl or crouch along the walls where a sub could realistically live, listening as you go. The spot where bass sounds smoothest and most even, rather than loudest, is roughly where the sub belongs. Sound works both ways, so the swap holds up.",
        "Mark two or three candidate spots with tape. Most rooms offer fewer options than people hope: a cable run, a door swing, a radiator, a partner who objects to a black cube in the middle of the floor. That is fine. You are choosing the best of the available spots, not chasing a laboratory result. Our [Room Mode Calculator](/tools/room-mode-calculator) shows which bass frequencies your room dimensions tend to exaggerate, which helps explain why one seat booms."] },
      { heading: "Level first, then crossover, then leave it", body: [
        "Once the sub is placed, resist the urge to crank it. Set its volume so bass supports the scene instead of announcing itself. A good check: turn the sub off mid-scene. You should miss weight and warmth, not feel like half the soundtrack left the building. If switching it off is a relief, it was too loud. If you cannot tell, nudge it up a touch and test again.",
        "The crossover control decides which low sounds go to the sub instead of your speakers or soundbar. Small speakers need more help, so they usually suit a higher crossover; bigger speakers can handle more themselves. Our [HDMI ARC and eARC soundbar guide](/guides/hdmi-arc-earc-soundbar-guide) covers getting the signal there cleanly. Change one control at a time, replay the same scene, and stop when it sounds natural. Endless tweaking is how a good setup gets talked into a worse one."] },
      { heading: "Neighbours, floors and late nights", body: [
        "Bass travels through floors and walls far more eagerly than dialogue does. If you play late, a sub on a hard floor above someone else's bedroom is a relationship decision as much as an audio one. A thick rug or isolation feet can take some sting out of the vibration, and many systems have a night mode that trims deep bass while keeping voices clear. Use it. Nobody's immersion survives a knock on the wall.",
        "Headphones remain the honest late-night answer, and our [audio and headset setup guide](/guides/audio-headset-setup) helps there. For daytime play, keep the sub level modest, keep it out of the corner if you can, and remember the goal: explosions should feel big, not make the room buzz like a fridge."] },
    ],
    tips: ["Corners make bass louder and worse; try along a wall instead.", "Smoothest spot wins, not the loudest spot.", "Set level so switching the sub off loses warmth, not half the scene.", "Change one control at a time and replay the same scene.", "Night mode or headphones after dark; bass travels."],
    faqs: [
      { q: "Can a subwoofer sit behind the sofa?", a: "Sometimes, yes. Low bass is hard to locate by ear, so a spot behind or beside the seat can work well. Test it with the crawl method and check cables are not a trip hazard." },
      { q: "Why does bass boom in one seat only?", a: "Room dimensions reinforce certain low frequencies in certain places. Moving the sub, or moving your seat slightly, often evens it out more than any setting." },
      { q: "Do I need a subwoofer at all?", a: "No. Plenty of soundbars and headsets give a satisfying result without one, especially in small rooms or flats. A sub adds weight, but placement hassle is part of the price." },
    ],
    related: ["gaming-room-acoustics-guide", "hdmi-arc-earc-soundbar-guide", "soundbar-headset-tv-speakers-guide", "audio-headset-setup"],
  },
  {
    slug: "clip-editing-workflow-guide",
    title: "Edit Game Clips Without the Mess",
    description: "A folder of raw clips nobody watches helps no one. A simple trim, caption and export routine turns your best moments into clips worth sharing.",
    category: "Gameplay & Systems", published: "28 December 2026", updated: "28 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Start by throwing most of it away", body: [
        "Here is the uncomfortable bit: most clips are not worth editing. The near-miss, the almost-funny crash, the five minutes where something eventually happens — your future self will not watch these, and neither will anyone else. Editing goes faster when you are ruthless first. Skim each clip once, keep the ones with a clear moment in the first few seconds, and delete or archive the rest without a ceremony.",
        "Our [organising clips and photos guide](/guides/organising-clips-and-photos-guide) gives you a folder system so this skim takes minutes instead of an evening. Editing on top of chaos just produces tidier chaos. Ten minutes of sorting saves an hour of scrolling past filenames like clip_final2_REAL.mp4."] },
      { heading: "Trim to the moment, then trim again", body: [
        "Good clips start late and end early. Cut the wandering before the moment and the standing around after it. If a viewer needs context, two seconds of lead-in is usually plenty; if they need a paragraph of explanation, the clip probably is not carrying its weight. Watch your trimmed version once at full speed and ask one question: where did my attention dip? Cut there.",
        "Keep the original file untouched and export edits as new files. Storage is cheaper than regret, and our [Capture Storage Estimator](/tools/capture-storage-estimator) helps you plan space for originals plus exports. Name exports with the date and a few plain words about the moment. Future you, searching at midnight, will be grateful."] },
      { heading: "Captions and sound do the heavy lifting", body: [
        "Plenty of people watch clips muted — on a bus, in bed, at work pretending not to. A short caption saying what to watch for earns its place. Keep it honest and specific: what happened, not hype about it. If your clip has voice chat, check who else is audible before sharing. Friends did not agree to be in your highlight reel just because they were in your party.",
        "Volume jumps are the fastest way to make someone close a clip. If one moment is much louder than the rest, bring it down rather than pushing everything else up. Our [screenshot privacy guide](/guides/screenshot-privacy-metadata-guide) covers the metadata side of sharing; the same caution applies to usernames, notifications and anything personal visible on screen. Crop or cover what should not travel."] },
      { heading: "Export once, share deliberately", body: [
        "Pick export settings that suit where the clip is going and stop fiddling. A clean, watchable file beats a giant one that takes ten minutes to upload and gets compressed anyway. If you share in more than one place, keep one good master export and let each platform do its own shrinking.",
        "Then share like you mean it: one clip, a line of context, no apology tour. Our [screenshots and clips guide](/guides/screenshots-and-clips-guide) covers capturing better source material next time, which quietly makes every future edit easier. The best editing trick is still recording a moment worth keeping."] },
    ],
    tips: ["Delete ruthlessly before editing anything.", "Start late, end early; cut where attention dips.", "Keep originals untouched; export as new files.", "Caption for muted viewers; check voice chat consent.", "Watch for usernames and notifications before sharing."],
    faqs: [
      { q: "How long should a shared clip be?", a: "As short as the moment allows. Many great clips land under thirty seconds. If nothing happens for five seconds, that stretch is a candidate for the bin." },
      { q: "Do I need paid editing software?", a: "No. Free editors and the tools built into consoles and phones handle trimming, captions and export perfectly well. Learn one tool properly instead of collecting five." },
      { q: "Should I keep every original clip?", a: "Keep originals of clips you edited and moments you love. The rest can go. A small folder you actually browse beats an archive you avoid." },
    ],
    related: ["organising-clips-and-photos-guide", "screenshots-and-clips-guide", "screenshot-privacy-metadata-guide", "streaming-and-recording-setup-guide"],
  },
  {
    slug: "console-warranty-claim-guide",
    title: "Console Warranty Claim: Do It Right",
    description: "A faulty console is stressful enough without a rejected claim. Gather proof, back up saves, and follow the claim steps in the right order.",
    category: "Buying Guide", published: "28 December 2026", updated: "28 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "First, work out whose problem it is", body: [
        "Two different promises might cover your console. The shop that sold it usually has its own returns window, and the manufacturer offers a warranty on top. Early faults are often fastest through the retailer; later ones usually go to the manufacturer. Our [refunds and returns checklist](/guides/refunds-and-returns-checklist) helps with the shop side, and the [extended warranty buying guide](/guides/extended-warranty-buying-guide) explains what extra cover actually adds.",
        "Read the terms that came with your machine before assuming anything. Warranty length, what counts as a defect, and whether accidental damage is included all vary by region and retailer. A cracked case from a drop is a different conversation from a console that stopped reading discs on its own. Knowing which conversation you are in saves days of going in circles."] },
      { heading: "Gather proof before you contact anyone", body: [
        "Find the receipt or order email, the serial number from the console label, and a short description of the fault. Note when it started and whether it happens every time or only sometimes. Intermittent faults are the ones that come back marked no fault found, so a phone video of the problem happening is genuinely useful evidence, not paranoia.",
        "Our [Warranty Expiry Planner](/tools/warranty-expiry-planner) turns a purchase date and cover length into the date that matters, which is handy when you are not sure cover is still running. If it has expired, ask anyway — politely. Retailers and manufacturers sometimes help outside the strict window, especially for known faults, but treat that as goodwill rather than a right."] },
      { heading: "Back up before the box leaves", body: [
        "Assume the console that comes back might not be the one you sent, or might come back wiped. Upload saves to cloud storage if your subscription includes it, copy what you can to external storage, and note your account details somewhere safe. Our [cloud saves and backups guide](/guides/cloud-saves-and-backups-guide) walks through the options without assuming a subscription.",
        "Remove discs, external drives and anything else that is not part of the claim, unless the instructions say otherwise. Photograph the console's condition and the serial label before packing. If a dispute starts later about scratches or a different unit, those photos end it quickly. Keep the tracking receipt until the replacement is in your hands and working."] },
      { heading: "While you wait, and when it returns", body: [
        "Repair times vary and estimates slip, so plan for a gap. This is a decent moment to clear a backlog game on another device or finally read the manual for something you own. When the console returns, test the exact fault first, then the basics: disc reading, controllers pairing, network connection, and your saves restored.",
        "If the same fault returns, say so clearly and reference the earlier claim number. Repeat faults deserve escalation, and a tidy paper trail — dates, claim numbers, names — makes that conversation much easier. Keep everything in one folder or email thread. Boring, yes. Effective, also yes."] },
    ],
    tips: ["Check retailer returns and manufacturer warranty separately.", "Receipt, serial number and a fault video before you call.", "Back up saves; assume the returned unit may be wiped.", "Remove discs and drives; photograph condition and serial.", "Keep claim numbers and tracking until it works again."],
    faqs: [
      { q: "Should I claim through the shop or manufacturer?", a: "Early faults are often quicker through the retailer; later ones usually belong with the manufacturer. Check both sets of terms, because windows and cover differ." },
      { q: "Will I lose my saves during repair?", a: "Possibly, if the unit is replaced or wiped. Back up to cloud or external storage first and treat anything left on the console as gone." },
      { q: "What if my warranty just expired?", a: "Ask politely anyway and explain the fault clearly. Help outside the window is goodwill, not a right, but it does happen, especially for known issues." },
    ],
    related: ["extended-warranty-buying-guide", "refunds-and-returns-checklist", "cloud-saves-and-backups-guide", "used-console-buying-checklist"],
    sources: [{ label: "PlayStation Support (official)", url: "https://www.playstation.com/support/" }, { label: "Xbox Support (official)", url: "https://support.xbox.com/" }],
  },
  {
    slug: "router-placement-gaming-guide",
    title: "Router Placement for Better Gaming Wi-Fi",
    description: "Your router's hiding spot might be the real lag culprit. Height, walls and distance matter more than most settings menus ever will.",
    category: "Settings", published: "28 December 2026", updated: "28 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "The cupboard is the problem", body: [
        "Routers end up in terrible places for understandable reasons: the socket is behind the TV, the box is ugly, the cable is short. So it lives in a cupboard, on the floor, behind a metal stand, broadcasting bravely through furniture. Wi-Fi is radio. Every wall, door and appliance between router and console takes a bite out of the signal, and thick masonry takes a bigger bite than plasterboard.",
        "Before buying anything, try moving what you own. Higher is usually better than floor level, central beats a far corner, and open air beats a closed cabinet. Our [wired vs Wi-Fi download setup guide](/guides/wired-vs-wifi-download-setup) is honest about when a cable beats all of this, because sometimes it simply does."] },
      { heading: "Distance, walls and the 5 GHz trade", body: [
        "The faster 5 GHz band is also the one that struggles most through walls. In the same room it flies; two rooms away it can fall apart, while the slower 2.4 GHz band plods on more reliably. If your console sits far from the router, testing both bands for an evening each tells you more than any speed-test screenshot. Our [internet speed test guide](/guides/internet-speed-test-guide) shows how to measure in a way that means something.",
        "Kitchens and bathrooms are quietly hostile: tiles, water in pipes, metal appliances. A router on the other side of a bathroom wall is working harder than it looks. If the direct path to your console crosses those rooms, shifting the router even a metre or two sideways can change the path completely. Small moves, real differences."] },
      { heading: "Interference you can actually fix", body: [
        "Neighbouring networks crowd the same channels, especially in flats. Most routers can pick a less busy channel automatically, and some apps show which channels are packed. It is worth one look, not an obsession. Microwaves, baby monitors and old cordless gear can also stomp on 2.4 GHz while they run, which explains lag that arrives exactly at dinner time.",
        "Keep the router away from big metal objects and stacked electronics where you can. A games console, a TV and a router in a tight pile is a warm, noisy neighbourhood for radio. A little separation helps heat as well as signal, and our [console ventilation and dust guide](/guides/console-ventilation-and-dust-guide) covers the airflow side."] },
      { heading: "When placement is not enough", body: [
        "If the console is simply too far, options exist in rough order of effort: a long ethernet cable run neatly, a powerline adapter using your home wiring, a mesh system with a node near the console, or moving the console. Our [NAT type and router checks guide](/guides/nat-type-and-router-checks-guide) covers the settings side once the signal itself is healthy.",
        "Test honestly after each change: same game, same time of evening, a few sessions. One good night proves little, because networks have moods. A week of stable evenings is the result you are after, and placement is often the cheapest way to get it."] },
    ],
    tips: ["Out of the cupboard, up high, as central as you can.", "Test both Wi-Fi bands where the console actually sits.", "Avoid paths through bathrooms and kitchens if possible.", "Check channel crowding once; do not obsess.", "A cable still beats clever placement when it is practical."],
    faqs: [
      { q: "Does router height really matter?", a: "Usually, yes. Signals spread better from higher, open positions than from floor level behind furniture. It costs nothing to test for an evening." },
      { q: "Is 5 GHz always better for gaming?", a: "In the same room, generally. Through several walls it can be worse than 2.4 GHz. Test both at the console's real location before deciding." },
      { q: "Will a mesh system fix everything?", a: "It helps when distance is the problem, especially with a node near the console. It will not fix a slow connection coming into the house." },
    ],
    related: ["nat-type-and-router-checks-guide", "wired-vs-wifi-download-setup", "internet-speed-test-guide", "slow-download-and-connection-fixes", "ethernet-cable-run-planning-guide"],
  },
  {
    slug: "left-handed-controller-remapping-guide",
    title: "Left-Handed Controller Remapping Guide",
    description: "Standard layouts assume a right-handed player. Remapping sticks and buttons can make a controller feel built for your hands instead of against them.",
    category: "Settings", published: "28 December 2026", updated: "28 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "What remapping can and cannot do", body: [
        "Modern consoles let you swap buttons at system level, and many games offer their own layouts on top. That combination covers a lot: swapping sticks, moving frequent actions to your stronger hand, or shifting a button you keep missing. What it cannot do is move the physical sticks, so remapping is about working with the pad you have, not redesigning it.",
        "Start by naming the actual problem. Is aiming with the right stick the issue, or is it reaching face buttons while steering? Those need different fixes. Our [accessibility and comfort settings guide](/guides/accessibility-comfort-settings) covers the wider menu of options, and the [adaptive controller guide](/guides/adaptive-controller-accessibility-guide) looks at hardware built for different hands and needs."] },
      { heading: "Swapping sticks: the big one", body: [
        "For many left-handed players, swapping the sticks — move with the right, aim or look with the left — is the change that makes games click. Expect a clumsy week. Your hands have years of habit to unlearn, and the first sessions will feel worse before they feel better. Judge the swap after several sessions, not after twenty minutes of walking into walls.",
        "Check whether the swap lives in the game, the console settings, or both, and pick one place to apply it. Applying it twice cancels it out, which is a special kind of confusing. Write down what you changed and where. If a friend picks up your controller, a note saves them from concluding the pad is broken."] },
      { heading: "Buttons your strong hand should own", body: [
        "Put the actions you use constantly — interact, sprint, dodge, whatever the game demands — where your stronger fingers rest naturally. Rare actions can live further away. Triggers and bumpers deserve special attention because they are reachable without leaving the sticks, which matters in anything fast.",
        "Our [controller grip and comfort guide](/guides/controller-grip-and-comfort-ergonomics) helps with the physical side: grip size, thumb position, and why your hands ache by hour two. Remapping plus a comfortable grip beats either one alone. And if a layout causes pain rather than awkwardness, stop and change it. Pain is information, not a skill issue."] },
      { heading: "Profiles, shared consoles and patience", body: [
        "Save your layout under your own profile if the console allows it, so family members keep their standard setup and yours survives updates. Our [shared TV profiles and saves guide](/guides/shared-tv-profiles-and-saves) covers keeping everyone's settings separate without arguments.",
        "Give a new layout a fair trial in a low-stakes setting first — free-roam, a practice area, an easy mission — before judging it in the hardest fight you own. Small adjustments after that are normal. The goal is a controller you stop thinking about, and that is absolutely achievable with a pad that was not designed with you in mind."] },
    ],
    tips: ["Name the exact problem before changing anything.", "Swap sticks in one place only, game or system, not both.", "Give a new layout several sessions before judging it.", "Frequent actions belong under your stronger fingers.", "Save the layout to your own profile on shared consoles."],
    faqs: [
      { q: "How long does a stick swap take to feel normal?", a: "Expect several sessions of clumsiness. Most players feel the improvement within a week of regular play, but judge it after that week, not after one evening." },
      { q: "Should I remap in the game or the console settings?", a: "Pick one place. Console-level remapping applies everywhere, which is convenient; game-level layouts can be finer. Applying the same swap in both cancels it out." },
      { q: "What if remapping is not enough?", a: "Look at adaptive controllers and accessibility hardware, which exist precisely for hands the standard pad ignores. Our adaptive controller guide is a sensible starting point." },
    ],
    related: ["accessibility-comfort-settings", "adaptive-controller-accessibility-guide", "controller-grip-and-comfort-ergonomics", "controls-beginner-tips"],
    sources: [{ label: "PlayStation Support (official)", url: "https://www.playstation.com/support/" }, { label: "Xbox Support (official)", url: "https://support.xbox.com/" }],
  },
];
