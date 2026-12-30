// ============================================================
// GUIDES EXTRA J - daily batch, 17 December 2026.
// Original English writing only. General advice and verified
// facts only; nothing invented about missions, codes or stats.
// Settings mentioned conditionally ("if the option exists")
// because exact menus differ by game, console and TV.
// ============================================================

export const guidesExtraJ = [
  {
    slug: "room-lighting-and-screen-glare-guide",
    title: "GTA 6 Room Lighting and Glare Guide",
    description: "A bright window can wash Leonida out faster than any picture setting. Fix glare with light position, curtains and sensible brightness, in that order.",
    category: "Settings", published: "17 December 2026", updated: "18 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Glare is a room problem before it is a TV problem", body: [
        "If daytime scenes look grey and night scenes turn into a mirror, don't start by cranking the brightness. That usually makes the washed-out parts brighter without bringing back the detail you lost. The real culprit is light landing on the screen, or a bright window sitting right where your eyes keep drifting. Fix the room first and the picture often sorts itself out.",
        "Sit in your usual spot and look at the switched-off screen. Whatever you can see reflected there — a window, a lamp, a pale wall — is competing with the game. That quick check tells you more than any menu. Our [TV picture calibration guide](/guides/tv-picture-calibration-guide) assumes the room is sorted first, and this is why."] },
      { heading: "Move the light, not just the curtains", body: [
        "The worst setup is a window directly behind the TV, because your eyes keep adjusting to the bright rectangle around the picture. A window behind you is nearly as bad, since it reflects straight off the glass. Side light is the sweet spot. If you can't move the TV, even shifting your seat a little can move the reflection out of the middle of the screen.",
        "Curtains help, but full blackout at noon can make the room feel like a cave and tire your eyes in a different way. A sheer curtain or a blind angled upward often does the job while keeping the room pleasant. In the evening, a soft lamp behind or beside the TV beats a bare ceiling light overhead. Keep it dim enough that it doesn't bounce off the screen, and warm rather than harsh white if the bulb gives you the choice."] },
      { heading: "Then set brightness for the room you actually have", body: [
        "Once the reflections are under control, revisit brightness and contrast. A picture tuned in a dark room will look murky at midday, and a midday setup will glare at midnight. If your TV offers separate picture presets, keep one for day and one for night instead of re-tuning every time the sun moves. Some sets adjust automatically with a light sensor; if yours does and the picture keeps shifting mid-scene, try turning that sensor off for a session and compare.",
        "Don't forget the HUD. Bright rooms make small text and faint markers hard to read, and squinting through a whole session is exhausting. If the game offers HUD size or opacity options, a small bump helps more than extra TV brightness. Our [HUD readability guide](/guides/hud-readability-guide) covers that side properly."] },
      { heading: "A ten-minute check before you buy anything", body: [
        "Before spending on blackout curtains or a new screen, run through the free fixes. Turn the screen slightly, close the worst curtain, move the lamp, sit a cushion to the left. Small geometry changes beat expensive purchases surprisingly often. Take a photo of the switched-off screen from your seat before and after; reflections are easier to judge in a still image than from memory.",
        "If glare still wins after all that, the honest answer may be timing. Save the darkest story missions for the evening and use bright afternoons for exploring, photo mode or tidying your setup. It sounds like surrender. It isn't — it's matching the session to the room, the same way you'd match it to the time you have."] },
      { heading: "Day session versus night session", body: [
        "Picture two sessions in the same room. At two in the afternoon, sunlight from the left washes out dark scenes, so the blind goes half down, the seat shifts slightly right, and the TV stays on its brighter day preset. At ten at night, the blind no longer matters; instead the ceiling light goes off, a dim lamp sits beside the screen, and the night preset keeps blacks from glowing grey in the corners.",
        "The point is that one perfect setting rarely survives both rooms, because they're really two different rooms sharing one sofa. Label the presets if your TV allows it, and change them when you change the lamp, not after an hour of squinting. If space is tight and the sofa can't move, our [small room setup guide](/guides/playing-in-a-small-room-setup) shows which compromises to make first when distance, light and heat all compete at once."] },
    ],
    tips: ["Check the switched-off screen for reflections first.", "Side light beats a window behind the TV or behind you.", "Keep separate day and night picture presets if you can.", "Fix glare before touching brightness.", "A dim lamp beside the TV beats a bare ceiling light."],
    faqs: [
      { q: "Should I just turn brightness up in a bright room?", a: "Only a little, and only after fixing reflections. Brightness can't restore detail that glare has washed out; it mostly lifts the grey. Move the light first, then fine-tune." },
      { q: "Are blackout curtains worth it for gaming?", a: "They help if a window faces the screen and you play a lot in daylight. Try a sheer curtain, an angled blind and a small seat shift first — those free changes often get you most of the way." },
      { q: "Why do my eyes hurt in a dark room with a bright TV?", a: "The contrast between a bright screen and a dark room forces your eyes to work harder. A soft, dim light near the TV reduces that gap and usually feels better within one session." },
    ],
    related: ["tv-picture-calibration-guide", "hud-readability-guide", "playing-in-a-small-room-setup", "projector-gaming-setup-guide", "tv-bias-lighting-setup-guide"],
    sources: [{ label: "PlayStation (official)", url: "https://www.playstation.com/" }, { label: "Xbox (official)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "nat-type-and-router-checks-guide",
    title: "GTA 6 NAT Type and Router Checks",
    description: "Downloads crawl or friends can't join? NAT type and router placement explain a lot. Here's how to check both without breaking your home network.",
    category: "Settings", published: "17 December 2026", updated: "18 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "What NAT type actually means for you", body: [
        "Your router stands between your console and the internet, deciding which incoming connections get through. NAT type is shorthand for how strict that gatekeeping is. An open NAT lets games connect to other players easily. A strict one can block voice chat, make joining friends flaky, or slow matchmaking — while downloads still work fine, which is why people miss it.",
        "Check before you change anything. Both consoles show connection details in their network settings, including NAT type or a similar label. Write down what it says, plus your download and upload results from the same screen. That baseline matters, because router tweaks are easy to make and hard to undo from memory. Our [slow download fixes guide](/guides/slow-download-and-connection-fixes) covers the speed side if that's your main symptom."] },
      { heading: "Placement and wiring beat settings, most days", body: [
        "A router stuffed behind a TV cabinet, on the floor, or two rooms away will underperform no matter how clever the settings are. Wi-Fi hates walls, metal and distance, in roughly that order. If you can run an ethernet cable to the console, do it — it's the single most reliable upgrade for both speed and stability, and it costs less than most accessories people buy first.",
        "Can't wire it? Move the router higher and more central if your cabling allows, keep it out of closed cabinets, and check whether your console is on the faster 5 GHz band if your router offers both. The [wired vs Wi-Fi guide](/guides/wired-vs-wifi-download-setup) walks through that decision, and our [Cable Length & Slack Calculator](/tools/cable-length-slack-calculator) helps you measure a cable run before buying one that's a metre short."] },
      { heading: "The settings worth touching — carefully", body: [
        "If NAT stays strict on a wired connection, the usual fixes live in the router: UPnP, which lets the console request the ports it needs, or port forwarding rules you set by hand. UPnP is the simpler first step for most homes. Change one thing, restart the console, re-check the NAT reading. Changing three things at once leaves you guessing which one helped, or which one broke the printer.",
        "Be honest about the risks, too. Opening ports you don't understand, or putting a console in a router's DMZ because a forum said so, trades security for convenience. If your internet provider uses carrier-grade NAT, some fixes simply won't work from your side, and the provider's support line is the honest next step. Anyone selling a 'NAT fixer' download is selling you a problem."] },
      { heading: "Know when it's not your network at all", body: [
        "Launch weeks strain everyone's services. If downloads crawl for the whole internet on release night, your router is probably innocent. Test with a second device, try again at a quieter hour, and check official status pages before rebuilding your network at midnight. Patience is a legitimate troubleshooting step.",
        "Keep a tiny log while you work: date, what you changed, what the console reported after. Two lines per change. When something finally improves, you'll know why — and when a future update resets a setting, you'll know what to restore instead of starting from zero."] },
      { heading: "A worked example: strict NAT, failed joins", body: [
        "Say downloads are fine but joining a friend fails twice, and the console reports a strict NAT. Don't start by forwarding ports at random. First plug in an ethernet cable if you can and re-check; if the reading improves, your problem was the wireless path, not the router rules. If it stays strict while wired, note the exact label, restart the console once, and check again before touching any router settings at all.",
        "Only then try UPnP if it's off, restart, and re-check the same screen. One change, one result, written down each time. If nothing moves, ask your provider about carrier-grade NAT instead of stacking more rules on top. That order saves an evening of pure guesswork. Our [wired versus Wi-Fi guide](/guides/wired-vs-wifi-download-setup) explains why the cable test comes first, even when the router settings look like the obvious culprit."] },
    ],
    tips: ["Check NAT type in console network settings before changing anything.", "A wired connection beats most router tweaks.", "Change one router setting at a time, then re-check.", "Avoid DMZ shortcuts and 'NAT fixer' downloads.", "Launch-night slowness is often the service, not your router."],
    faqs: [
      { q: "Does NAT type affect download speed?", a: "Usually not much. NAT mostly affects connecting to other players, voice chat and joining sessions. Slow downloads point more at Wi-Fi quality, wiring, or busy servers." },
      { q: "Is UPnP safe to turn on?", a: "For most home networks it's the standard, simple option, and consoles are designed around it. If you'd rather be strict, manual port forwarding is the alternative — just follow your console maker's official guidance." },
      { q: "My NAT is strict and nothing helps. Now what?", a: "Ask your internet provider whether your connection uses carrier-grade NAT, which can block these fixes. They may offer a public IP option. Don't pay third parties who promise to fix it remotely." },
    ],
    related: ["wired-vs-wifi-download-setup", "slow-download-and-connection-fixes", "download-data-cap-planning", "router-placement-gaming-guide"],
    sources: [{ label: "PlayStation (official)", url: "https://www.playstation.com/" }, { label: "Xbox (official)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "console-storage-expansion-buying-guide",
    title: "GTA 6 Storage Expansion Buying Guide",
    description: "Running out of room before launch? Compare console storage expansion by usable space, speed requirements and price per gigabyte — not the box art.",
    category: "Buying Guide", published: "17 December 2026", updated: "18 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "First, check whether you need it yet", body: [
        "Storage anxiety sells a lot of drives. Before buying, look at what's actually on your console. Old games you finished months ago, duplicate captures, a demo from last year — deleting those is free, and it often frees more than you expect. Our [storage and download management guide](/guides/storage-download-management) has the tidy-up order that hurts least.",
        "Then do the honest maths. How much space do you need for the game, its updates, and the two or three other games you genuinely rotate? The [Storage Space Planner](/tools/storage-planner) turns that into a number. Buy for that number plus breathing room, not for a fantasy library you'll never install at once."] },
      { heading: "Compatibility is the whole ballgame", body: [
        "Console storage isn't generic. Each platform has specific requirements — form factor, speed, heatsink, or a proprietary card — and a drive that misses one requirement may not work at all, or may work only for storing games rather than playing them. Read your console maker's official requirements before comparing prices, and check the exact model number of anything you're about to buy. 'Fits most consoles' on a listing is not a specification.",
        "That distinction between playing and storing matters. Some cheaper external drives are fine for parking games you rotate occasionally, but current-generation games often need the fast internal-class storage to run. If a listing is vague about which it does, assume the worse option until the maker confirms otherwise in writing."] },
      { heading: "Price per usable gigabyte, not headline size", body: [
        "Two drives with the same number on the box can leave you different usable space once formatting takes its cut, and prices jump around weekly. Compare price per gigabyte with our [Storage Price-per-GB Comparator](/tools/storage-price-per-gb-comparator), using the prices you're actually quoted today. The biggest drive is sometimes the worst deal; the mid-size one on sale often wins.",
        "Think about time, too. A drive that saves you deleting and re-downloading a huge game every month pays for itself in evenings, especially on a capped connection. If your downloads are slow or metered, extra space is worth more to you than to someone on fast fibre. Our [data cap planning guide](/guides/download-data-cap-planning) helps weigh that side."] },
      { heading: "Buy it like you'll return it", body: [
        "Keep the receipt, the packaging and the order email until the drive is installed, formatted and holding a game that launches. Test it the day it arrives, not the night before a big release. If it needs a heatsink or a firmware step, do that while returns are still easy.",
        "And buy from somewhere you'd trust with a warranty claim. Storage fails rarely but completely, and a no-name listing with a too-good price is where counterfeits live. The [budget gaming setup guide](/guides/budget-gaming-setup) makes the same point about the whole setup: save money on the visible stuff, not on the parts holding your library."] },
      { heading: "A worked example with real numbers", body: [
        "Suppose your console shows 90 GB free, the games you actually rotate need 140 GB between them, and you want 30 GB spare for updates and captures. Your real shortfall is 80 GB, not 'as much as possible'. That changes the shopping list completely: a modest expansion may cover you comfortably for a good while, while the largest drive only wins if its price per gigabyte is genuinely better on the day you actually buy it.",
        "Run your own figures through that same sum before comparing models: space needed, minus space free, plus breathing room. Then check compatibility, and only then price. Reversing that order is how people buy a bargain drive that parks games instead of playing them. Our [storage and download management guide](/guides/storage-download-management) helps you free space first, which sometimes shrinks the shortfall enough to delay the purchase altogether."] },
    ],
    tips: ["Delete first — free space beats bought space.", "Check official compatibility requirements before prices.", "Confirm whether it plays games or only stores them.", "Compare price per gigabyte at today's prices.", "Install and test while returns are still easy."],
    faqs: [
      { q: "How much extra storage should I buy?", a: "Enough for the game, its updates and the few titles you actually rotate, plus headroom. The Storage Space Planner works it out from your numbers instead of a guess." },
      { q: "Can I play from a cheap external drive?", a: "It depends on the console and the drive. Some external storage only parks games; current-generation titles often need fast internal-class storage to run. Check official requirements for your exact model." },
      { q: "Is the biggest drive the best value?", a: "Often not. Prices per gigabyte vary a lot between sizes and sales. Compare the drives you're actually considering at today's prices before deciding." },
    ],
    related: ["storage-download-management", "budget-gaming-setup", "download-data-cap-planning"],
    sources: [{ label: "PlayStation (official)", url: "https://www.playstation.com/" }, { label: "Xbox (official)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "spoiler-safe-social-media-muting-guide",
    title: "GTA 6 Spoiler-Safe Social Media Guide",
    description: "One thumbnail can ruin a story beat you waited years for. Mute the right words, tame recommendations and keep browsing without hiding from the internet.",
    category: "News & Safety", published: "17 December 2026", updated: "18 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Spoilers arrive as pictures, not paragraphs", body: [
        "Most people imagine a spoiler as a block of text they can choose not to read. In practice it's a thumbnail, an autoplaying clip, a screenshot in a group chat — seen before you've decided anything. So the goal isn't willpower. It's reducing how often the game appears in your feeds at all, especially in launch week when every platform is pushing it.",
        "Start with muted words wherever your apps offer them. Cover the obvious: the game's full title, the short title, character names, and the words people pair with endings — 'ending', 'final mission', 'post-credits' and their equivalents in your language. Mute lists are blunt tools, and that's fine. You're building a fence, not writing poetry. Our [spoiler-free playing guide](/guides/spoiler-free-playing) covers the in-game habits that pair with this."] },
      { heading: "Tame the recommendations, not just the words", body: [
        "Muting words won't stop a recommendation engine that has decided you love this game. Use the 'not interested' or 'show less' controls on gaming clips for a while, even ones you'd normally enjoy. It feels wrong to reject good content, but a week of training the feed buys you a calmer month. Avoid searching the game's name on video platforms entirely; one search can refill your home page overnight.",
        "Group chats need a human agreement, not a setting. Ask friends to keep screenshots and story talk in a separate thread you can open when you're ready. Most people agree happily once asked plainly. The awkward version is silently resenting someone for a picture they sent in good faith. Our [screenshots and clips guide](/guides/screenshots-and-clips-guide) has the flip side: sharing your own captures without ruining anyone else's run."] },
      { heading: "Set a spoiler budget for news", body: [
        "You probably still want practical news: patch notes, server status, whether an update is worth downloading tonight. Choose one or two trusted, dated sources and check them deliberately instead of grazing feeds. Official channels and patch summaries give you the facts without the story beats. If a headline needs a character's fate to make sense, it isn't practical news.",
        "Decide in advance how long the strict rules last — until you finish the story, or a fixed number of weeks. A finish line makes the restrictions easier to keep, and stops the odd situation where you're still muting everything six months after the credits."] },
      { heading: "If something slips through", body: [
        "It happens. A thumbnail, a overheard conversation, a headline you read before you could look away. Don't go searching to confirm whether what you saw was real — that turns a fragment into the full picture. Note that you may have seen something, close the app, and play on. Half-remembered fragments often turn out wrong, early, or stripped of the context that makes them matter.",
        "And keep your own posting kind. No story screenshots without warning, no 'wait until you reach…' comments. The fence you're building works because other players respect it. Return the favour."] },
      { heading: "A ten-minute mute-list checklist", body: [
        "Work through it in order, app by app. First mute the full title, the short title and the main character names everywhere that allows it. Then add ending language: 'ending', 'final mission', 'post-credits', 'spoiler' itself, plus the same ideas in any other language you read. Finally, turn off autoplay where you can, because a muted word can't protect you from a clip that starts playing before you've even read its caption properly.",
        "Test the fence gently by opening each app once and scanning only the top of the feed, ready to close it. If the game still appears, mute the account or topic rather than adding twenty more words. Repeat the check on release morning, when recommendations change fastest of all. Our [spoiler-free playing guide](/guides/spoiler-free-playing) covers the habits inside the game that keep this fence from being your only line of defence."] },
    ],
    tips: ["Mute title, character names and ending-related words.", "Use 'not interested' on gaming clips for launch week.", "Ask friends for a separate spoiler thread.", "Get patch news from one dated, trusted source.", "If a fragment slips through, don't search to confirm it."],
    faqs: [
      { q: "Which words should I mute first?", a: "The game's full and short title, main character names, and ending-related phrases like 'final mission' and 'post-credits', in every language you read. Add more as you spot leaks in your feed." },
      { q: "Will muting words stop video recommendations?", a: "Not fully. Pair muted words with 'not interested' controls and avoid searching the game's name on video platforms during launch week, or the home page refills itself." },
      { q: "How long should I keep the strict rules?", a: "Until you finish the story or a set number of weeks — whichever you choose in advance. A clear finish line makes the restrictions easier to stick to." },
    ],
    related: ["spoiler-free-playing", "screenshots-and-clips-guide", "verifying-rumours-and-leaks"],
    sources: [{ label: "Rockstar Games (official publisher site)", url: "https://www.rockstargames.com/" }],
  },
  {
    slug: "tv-stand-wall-mount-safety-guide",
    title: "GTA 6 TV Stand and Wall Mount Safety",
    description: "A wobbling TV ruins immersion and worse. Check stand ratings, wall fixings and cable strain before a long session tests them for you.",
    category: "Settings", published: "17 December 2026", updated: "18 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "The stand has a rating. Believe it.", body: [
        "Every TV stand and wall mount carries a maximum screen size and weight, and those numbers assume the screen sits still — not that a controller cable gets yanked or a cat uses it as a launchpad. Check your TV's weight in its manual or on the label, compare it with the stand's rating, and leave real headroom. If the numbers are close, that's a no, however good the stand looks.",
        "Width matters as much as weight. A stand narrower than the TV's feet invites tipping, and feet near the edge of a unit are one bump away from a very expensive noise. Centre the screen, keep the feet fully supported, and if children or pets share the room, use the anti-tip strap many TVs include. It takes five minutes and nobody ever regrets it. Our [small room setup guide](/guides/playing-in-a-small-room-setup) covers arranging the rest of the furniture around that decision."] },
      { heading: "Wall mounting: studs, anchors and honesty", body: [
        "Wall mounting frees floor space and looks clean, but the wall decides whether it's safe, not the bracket. Solid masonry and timber studs hold mounts well with the right fixings. Hollow plasterboard needs proper anchors rated for the load, fixed exactly as their maker instructs. If you don't know what your wall is made of, find out before drilling — tapping and guessing is how TVs meet floors.",
        "Match the mount's VESA pattern and weight rating to your TV, use every screw hole the bracket provides, and level it before tightening everything down. Then hang the TV with a second person. Screens are awkward, heavier than they look, and impossible to catch gracefully. If renting rules or wall type say no, a good stand is not a compromise; it's the correct answer."] },
      { heading: "Cables pull harder than you think", body: [
        "A taut HDMI cable is a constant sideways force on a port, and a cable draped to the floor is a trip line waiting for a dark room. Leave gentle slack behind the TV, route cables so they don't bear the screen's weight or pull at an angle, and keep the console close enough that nothing stretches. Our [Cable Length & Slack Calculator](/tools/cable-length-slack-calculator) works out how much cable a run really needs once bends and slack are counted.",
        "Check heat while you're back there. Consoles and TVs both want airflow, and a mount that presses a screen flat against a hot wall, or a stand that boxes the console in, cooks everything slowly. The [console ventilation guide](/guides/console-ventilation-and-dust-guide) has the spacing habits that keep hardware alive."] },
      { heading: "The wobble test, done gently", body: [
        "Once everything is set, give the screen the lightest push at a corner. It should feel planted, with no rocking, creaking or sliding. Check again after a week; fixings settle, stands get nudged by cleaning, and cables get re-routed by helpful housemates. A ten-second check each time you dust is plenty.",
        "Finally, sit down and actually look. A safe mount at the wrong height still gives you a sore neck by the second mission. Centre of the screen near eye level from your seat is the target — the [monitor vs TV guide](/guides/monitor-vs-tv-for-console-gaming) and our viewing tools help if you're deciding between screens as well as stands."] },
      { heading: "A pre-session safety checklist", body: [
        "Before the first long session, run five checks in order. Confirm the stand or mount rating beats the TV's weight with room to spare. Push each corner gently and watch for rocking or sliding. Check every cable has slack and none crosses a walkway. Make sure vents on the TV and console aren't blocked. Finally, sit down and confirm the screen centre sits near eye level, not above it like a departure board in an airport.",
        "Repeat the wobble and cable checks after cleaning, moving furniture, or letting someone else re-route leads behind the unit. Those are the moments fixings get nudged and slack quietly disappears. If anything fails, fix it before playing rather than promising yourself you'll be careful; a yanked cable doesn't care about promises. Our [small room setup guide](/guides/playing-in-a-small-room-setup) helps arrange seating and cables once the screen itself is properly secure."] },
    ],
    tips: ["Compare TV weight with the stand or mount rating, with headroom.", "Use the anti-tip strap if children or pets share the room.", "Know your wall type before drilling anything.", "Leave cable slack; taut cables pull ports sideways.", "Re-check fixings after a week of settling."],
    faqs: [
      { q: "Can I wall-mount on plasterboard?", a: "Sometimes, with anchors rated for the load and fitted exactly as instructed — but it depends on the wall construction and TV weight. If you're unsure what the wall is, get advice before drilling, or use a rated stand." },
      { q: "How much headroom should a stand rating have?", a: "Treat the rating as a ceiling, not a target. If your TV is close to the maximum weight or size, choose a stronger stand. Bumps and cable pulls add forces the rating doesn't assume." },
      { q: "Does cable length affect safety?", a: "Yes. Taut cables strain ports and can tug a light screen; loose floor cables trip people. Measure the run with bends and slack included, then buy the next length up." },
    ],
    related: ["playing-in-a-small-room-setup", "monitor-vs-tv-for-console-gaming", "console-ventilation-and-dust-guide", "desk-cable-management-guide", "monitor-arm-buying-safety-guide"],
    sources: [{ label: "PlayStation (official)", url: "https://www.playstation.com/" }, { label: "Xbox (official)", url: "https://www.xbox.com/" }],
  },
];
