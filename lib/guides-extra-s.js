// ============================================================
// GUIDES EXTRA S - daily batch, 25 December 2026.
// Original English writing only. General advice and verified
// facts only; nothing invented about missions, codes or stats.
// ============================================================

export const guidesExtraS = [
  {
    slug: "tv-overscan-screen-fit-guide",
    title: "TV Overscan Cutting Off Your HUD? Fix It",
    description: "If map edges, health bars or subtitles sit half off screen, overscan is likely. Here is the one-setting fix on TV and console, plus how to prove it worked.",
    category: "Settings", published: "25 December 2026", updated: "25 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "The tell-tale signs", body: [
        "Overscan is an old broadcast habit that refuses to die. TVs used to crop the edges of the picture because analogue signals hid junk there, and plenty of modern sets still do it by default. On a film you would never notice. In a game you notice immediately: the minimap hugs the corner a little too hard, a health bar loses its end, subtitles sit half a line too low, or the edge of a menu is simply not there.",
        "The giveaway is that everything looks slightly zoomed. Text is a touch softer than it should be, because the TV is scaling the picture up and throwing the borders away. If your console says it is outputting a full picture and the corners still look cropped, do not blame the game. The TV is almost certainly stretching first and asking questions later."] },
      { heading: "The one setting that fixes it", body: [
        "Open your TV picture settings and look for the picture size or aspect ratio option. The name varies by brand — Screen Fit, Just Scan, Full Pixel, 1:1, Original — but the idea is the same: show every pixel the console sends, crop nothing. Pick that option instead of the plain 16:9 setting, which on many TVs quietly includes the crop. It takes ten seconds and it is the single most satisfying settings change in console gaming.",
        "Two traps catch people here. First, many TVs remember picture size per input, so fixing HDMI 1 does nothing for the console on HDMI 2. Set it on the input you actually play on. Second, avoid anything labelled Zoom or Wide Zoom; those crop harder, not less. Our [TV picture calibration guide](/guides/tv-picture-calibration-guide) covers what to adjust once the full picture is actually on screen."] },
      { heading: "Then check the console side", body: [
        "With the TV showing the whole frame, check your console display settings. Both PlayStation 5 and Xbox Series X|S have a display-area or safe-area adjustment that shrinks the interface inward. If you once dragged those corners in to compensate for a cropping TV, the HUD now floats oddly far from the edges. Reset it so the markers sit right at the corners of the screen, then fine-tune only if a particular game crowds the edge.",
        "Some games also offer their own HUD safe-area or margin slider. That is a comfort option, not a fix — use it because you like breathing room, not because the picture is broken. If text still feels hard to read after all this, our [HUD readability guide](/guides/hud-readability-guide) works through size, contrast and background options in order."] },
      { heading: "Prove it worked", body: [
        "Do not trust the menu; trust the corners. Load into the game, stand somewhere quiet, and look at all four edges. The minimap, health and money displays should sit fully inside the frame with a small, even margin. Subtitles should clear the bottom edge comfortably. If one side is still clipped, the TV setting did not stick, or you changed it on the wrong input — both happen more often than anyone admits.",
        "While you are in there, it is worth confirming the picture shape itself is right. Our [Aspect Ratio Calculator](/tools/aspect-ratio-calculator) shows the width and height for your screen size, and the [best settings general guide](/guides/best-settings-general-guide) puts overscan in context with game mode, brightness and the rest of the ten-minute setup. Fix the crop first, though. Every other adjustment is guesswork until you can see the whole picture."] },
    ],
    tips: ["Cropped HUD corners and soft text usually mean TV overscan.", "Choose Screen Fit, Just Scan or Full Pixel instead of plain 16:9.", "Picture size is often stored per HDMI input — set the right one.", "Reset the console display area after fixing the TV.", "Check all four corners in game to prove the fix worked."],
    faqs: [
      { q: "Why does my TV crop the game picture?", a: "Overscan is a leftover from broadcast TV, when edges hid signal junk. Many sets still crop by default. The Screen Fit or Just Scan picture-size option shows the full frame instead." },
      { q: "Will fixing overscan make text sharper?", a: "Usually, yes. The TV stops scaling the picture up, so text and HUD elements render at their real size instead of being stretched and cropped." },
      { q: "The fix worked on one input but not another. Why?", a: "Picture-size settings are often saved per HDMI input. Apply Screen Fit on every input you game on, then recheck the console display area." },
    ],
    related: ["tv-picture-calibration-guide", "hud-readability-guide", "best-settings-general-guide", "monitor-vs-tv-for-console-gaming"],
    sources: [{ label: "PlayStation (official store)", url: "https://www.playstation.com/" }, { label: "Xbox (official store)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "wired-vs-wireless-controller-guide",
    title: "Wired vs Wireless Controller: Honest Picks",
    description: "Wired pads never need charging; wireless pads never trip anyone. The honest trade-offs on latency, comfort and cost, so you buy the right controller once.",
    category: "Buying Guide", published: "25 December 2026", updated: "25 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Latency: the argument that will not die", body: [
        "Ask the internet and you will hear that wired is always faster. The truth is duller. A modern first-party wireless pad, used in the same room as the console, feels responsive enough that most players cannot tell it apart from a cable in normal play — driving, exploring, even aiming. Where wired genuinely wins is consistency: no interference from a router, a microwave or a neighbour's network, and no battery sagging at the worst moment.",
        "So be honest about your setup. Desk player, console within arm's reach, competitive streak? A cable costs you nothing and removes a variable. Sofa player three metres from the TV? The cable becomes the problem — across the floor, under feet, yanked by a passing cat. Comfort you feel every minute beats a theoretical advantage you cannot. Our [aim assist and camera settings guide](/guides/aim-assist-and-camera-settings-guide) will change how aiming feels far more than the cable will."] },
      { heading: "Batteries, cables and other daily friction", body: [
        "Wireless freedom is rented, and the rent is charging. A pad that dies mid-session is a small misery, and it always seems to happen during the one drive you were nailing. The fix is routine, not hardware: charge after long sessions, keep a spare cable by the sofa, and know roughly how many evenings a charge buys you. Our [Controller Battery Life Estimator](/tools/controller-battery-life-estimator) turns capacity and play hours into days between charges, and the [Controller Charge Time Calculator](/tools/controller-charge-time-calculator) covers the top-up side.",
        "Wired pads swap that friction for a different kind. Cables fray where they meet the pad, connectors loosen, and a three-metre lead has a talent for finding chair legs. A detachable cable you can replace cheaply matters more than braided marketing. And if you play with a headset plugged into the pad, check that the wired model still has the socket you need — some budget pads quietly drop it."] },
      { heading: "The second-pad question", body: [
        "Plenty of households end up with one of each, and that is often the smart answer. Your main pad stays wireless for the sofa. A cheaper wired pad lives in a drawer for guests, kids, or the friend who treats controllers like drumsticks. Nobody has to pair anything, nobody discovers a flat battery at game night, and the good pad stays good. Our [second controller buying guide](/guides/buying-a-second-controller-guide) helps you judge what that spare should cost.",
        "The reverse works too: wired at a desk setup where the cable never moves, wireless for everything else. What rarely makes sense is paying premium wireless money for a pad that will spend its life plugged in anyway. If the cable never leaves the desk, let the cable be the feature and spend the savings on grip, sticks or a better headset."] },
      { heading: "So which should you buy?", body: [
        "Buy wireless if you play from a sofa, share the TV, or hate cable clutter — then build the charging habit before the first flat battery teaches you. Buy wired if you sit close to the screen, play anything where consistency matters, or want a dependable spare that is always ready. Either way, hold the thing first if you can; shape and stick feel decide whether you love a pad long after the spec sheet is forgotten. Our [controller grip and comfort guide](/guides/controller-grip-and-comfort-ergonomics) explains what to check in the shop.",
        "One last piece of housekeeping: whichever you choose, keep the receipt and note the warranty end somewhere you will find it. Pads are wear items — sticks drift, triggers soften — and a claim inside the term is free money. The [controller battery and charging guide](/guides/controller-battery-and-charging-guide) covers looking after the wireless side properly."] },
    ],
    tips: ["Modern wireless feels fine for most sofa play; wired wins on consistency.", "A cable across the floor is a trip hazard, not a performance feature.", "Wireless only works with a charging routine — build one early.", "One wireless main pad plus a cheap wired spare suits many homes.", "Prefer a replaceable detachable cable on any wired pad."],
    faqs: [
      { q: "Is a wired controller actually faster?", a: "It removes wireless interference and battery worries, so it is more consistent. For most players on a sofa, a modern wireless pad feels just as responsive in everyday play." },
      { q: "Can I just use a wireless pad plugged in?", a: "Yes, and plenty of people do at a desk. Check whether your model still sends input over the cable or merely charges — the manual will say. If it lives plugged in, a cheaper wired pad may serve as well." },
      { q: "What makes a good spare controller?", a: "Always ready beats fancy. A wired pad needs no pairing or charging, which is exactly what you want when guests arrive or the main pad is flat." },
    ],
    related: ["buying-a-second-controller-guide", "controller-battery-and-charging-guide", "controller-grip-and-comfort-ergonomics", "headset-and-accessories-buying-guide"],
    sources: [{ label: "PlayStation (official store)", url: "https://www.playstation.com/" }, { label: "Xbox (official store)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "screenshot-privacy-metadata-guide",
    title: "Screenshot Privacy: What Clips Reveal",
    description: "A clip can reveal your username, friends, notifications and even where a photo was taken. Check these five things before you post screenshots or videos.",
    category: "News & Safety", published: "25 December 2026", updated: "25 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "What is hiding in the frame", body: [
        "A great screenshot feels harmless — it is just the game, right? Look again at the edges. Your username sits in a corner. A friend's gamertag floats over their character. A party invite or message notification slid in at the top. The clock in the corner says what time you play. None of that is secret on its own, but together it tells strangers who you are, who you play with, and when you are usually online.",
        "Video reveals more. Voice chat captures your friends saying names, places, school or work details they never agreed to publish. Background sounds give away a household. Even a short clip can carry a conversation that was meant for the party, not the internet. Before anything leaves your console, watch it once with the sound on and read every corner. It takes a minute and it is the whole job. Our [screenshots and clips guide](/guides/screenshots-and-clips-guide) covers capturing well; this page is about sharing safely."] },
      { heading: "The phone-photo trap", body: [
        "Console captures are one thing; photos of the screen taken on your phone are another. Phone photos often carry embedded location data from when the picture was taken. Post the original file and you may be posting a map pin to your home along with your high score. Most social apps strip that data on upload, but not every site, forum or chat app does, and sending the file directly definitely does not.",
        "The safe habit is simple: turn off location tagging in your camera app, or check the photo details before sharing and remove location if your phone offers the option. Better still, use the console's own capture and share tools, which do not know where you live. It is a boring precaution right up until the day it matters."] },
      { heading: "Friends, family and consent", body: [
        "Your clip, your call — but the voices in it are not only yours. Ask before posting anything where friends are identifiable, especially younger players, and take no for an answer without a debate. The same goes for family members wandering through a stream background or a photo of the TV with the room reflected in it. Reflections are sneaky: a dark loading screen turns your TV into a mirror, and it will happily show the room, the people and the paperwork on the table.",
        "If you stream or post regularly, our [streamer privacy and safety guide](/guides/streamer-privacy-and-safety-guide) goes deeper on separating your gaming identity from your real one. The short version holds for everyone: usernames are public, real names and addresses are not, and the line between them is yours to guard."] },
      { heading: "A thirty-second pre-post check", body: [
        "Run the same check every time and it becomes automatic. Corners: any usernames, notifications or invites visible? Sound: whose voices are in this, and did they agree? Source: is this a console capture, or a phone photo that might carry location? Timing: does posting now announce that you are home, awake, or away? Cropping fixes most frame problems, and our [organising clips and photos guide](/guides/organising-clips-and-photos-guide) helps you keep the keepers separate from the rest.",
        "Storage is the quiet partner in all this. Clips you never review pile up, and a full drive forces hasty deletions. The [Capture Storage Estimator](/tools/capture-storage-estimator) shows how fast recordings eat space, so you can keep the good ones and clear the rest on your terms. Share the moment, by all means — just decide what else you are sharing with it."] },
    ],
    tips: ["Read all four corners before posting: names, invites, notifications.", "Listen to clips once — friends' voices need their consent.", "Phone photos may carry location data; console captures do not.", "Dark screens reflect the room. Check reflections before sharing.", "Delay posting if it announces you are home or away."],
    faqs: [
      { q: "Do console screenshots contain my location?", a: "Console captures do not carry GPS location. The risk is phone photos of the screen, which may embed where the photo was taken. Check photo details or disable camera location tagging." },
      { q: "Is it okay to post clips with friends in them?", a: "Ask first, especially if voices or usernames are identifiable, and respect a no. What was said in a private party was not said for an audience." },
      { q: "What is the quickest privacy check before posting?", a: "Corners, sound, source, timing: visible names or notifications, whose voices are included, console capture or phone photo, and whether posting now reveals your routine." },
    ],
    related: ["screenshots-and-clips-guide", "streamer-privacy-and-safety-guide", "account-online-safety", "organising-clips-and-photos-guide"],
    sources: [{ label: "PlayStation (official store)", url: "https://www.playstation.com/" }, { label: "Xbox (official store)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "projector-gaming-setup-guide",
    title: "Playing GTA 6 on a Projector: Setup Guide",
    description: "A projector turns Leonida into a cinema wall, if the room cooperates. Brightness, throw distance, lag and sound, sorted before you drill any holes.",
    category: "Settings", published: "25 December 2026", updated: "25 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Big picture, honest trade-offs", body: [
        "There is nothing quite like a game world spread across a whole wall. Leonida at two metres wide makes a TV feel like a postage stamp, and for slow drives and sunsets it is glorious. But projectors ask more of the room than TVs do. They want darkness, distance, a flat pale surface and somewhere to put the box where its fan will not serenade you. Go in with eyes open and it is wonderful; expect TV convenience and it will annoy you nightly.",
        "Start with light. A projector cannot make black — it can only stop adding light — so a bright room washes the picture grey no matter what the box promises. Blackout curtains or evening-only sessions are the real specification. Our [room lighting and screen glare guide](/guides/room-lighting-and-screen-glare-guide) helps you tame a room before you spend anything."] },
      { heading: "Throw distance decides everything", body: [
        "Every projector has a throw ratio: how far back it must sit for a given picture width. Get this wrong and your dream screen either overflows the wall or shrinks to TV size from the only shelf you have. Measure your wall, pick a diagonal you can actually fit, then check the ratio on the spec sheet before buying. Our [Projector Throw Distance Calculator](/tools/projector-throw-distance-calculator) does the arithmetic from your numbers — diagonal, ratio range and the depth your room really has.",
        "Leave slack. Lens zoom ranges are narrower than they sound, keystone correction softens the image, and a projector perched at an angle to dodge a ceiling fan will never look quite square. Centre the lens on the screen, keep the unit level, and let the zoom do the fine work. If the room simply cannot give the distance, a large TV is not a defeat — our [monitor vs TV guide](/guides/monitor-vs-tv-for-console-gaming) compares the honest options."] },
      { heading: "Lag, brightness and the settings that matter", body: [
        "Input lag varies wildly between projectors, and cinema models sometimes prioritise picture processing over responsiveness. Look for a game mode and use it; it trims processing the same way it does on a TV. Our [TV game mode and input lag guide](/guides/tv-game-mode-and-input-lag-guide) explains what that switch actually does. Driving games forgive a little lag, but you will feel it in menus before you feel it on the road.",
        "Brightness is the other headline number, and it cuts both ways. A brighter projector fights ambient light better but runs hotter and louder. In a properly dark room, a modest model on eco mode can look rich and stay quiet — and the bulb or light source lasts longer. Match the machine to the room you have, not the showroom you visited."] },
      { heading: "Sound, heat and living with it", body: [
        "Projector speakers are an afterthought; plan real audio. A soundbar under the screen or a headset both work, but wireless audio can drift out of sync with the picture. If dialogue feels late, our [TV audio delay and lip-sync guide](/guides/tv-audio-delay-lip-sync-guide) walks through the fixes. Wired headphones from the controller remain the zero-drama option for late sessions.",
        "Finally, respect the heat and the dust. Projectors need airflow, filters need occasional cleaning, and a unit sealed into a pretty cabinet will cook itself. Keep vents clear, keep cables tidy so nobody trips the whole cinema over, and think about seating distance too — the [Viewing Distance Calculator](/tools/viewing-distance-calculator) helps you sit where the big picture fills your view without forcing your neck to referee. Set it up patiently once, and movie-night Leonida becomes a habit, not a project."] },
    ],
    tips: ["Projectors need darkness; ambient light washes out blacks.", "Check throw ratio against your wall before buying anything.", "Centre the lens and avoid heavy keystone correction.", "Use game mode to trim input lag, as on a TV.", "Plan real audio — built-in projector speakers disappoint."],
    faqs: [
      { q: "How far back does a projector need to sit?", a: "It depends on the throw ratio and your screen width: distance equals ratio multiplied by width. Our Projector Throw Distance Calculator works it out from your diagonal and ratio range." },
      { q: "Is a projector good for gaming lag?", a: "It varies by model. Choose one with a game mode and enable it. Cinema-focused models can add processing delay that you will feel in menus and steering." },
      { q: "Do I need a special screen?", a: "A smooth, pale, flat wall works surprisingly well in a dark room. A proper screen improves contrast and hides wall texture, but light control matters more than the surface." },
    ],
    related: ["monitor-vs-tv-for-console-gaming", "room-lighting-and-screen-glare-guide", "tv-game-mode-and-input-lag-guide", "playing-in-a-small-room-setup"],
    sources: [{ label: "PlayStation (official store)", url: "https://www.playstation.com/" }, { label: "Xbox (official store)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "gaming-goals-2027-planning-guide",
    title: "Set Gaming Goals for 2027 That Stick",
    description: "New year, same backlog guilt? Set a few gaming goals for 2027 you will actually keep, with a pace that fits real life instead of fighting it.",
    category: "Completion", published: "25 December 2026", updated: "25 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Fewer goals, chosen on purpose", body: [
        "Every January, players write a list long enough to need its own save file, then abandon it by February. The problem is rarely willpower. It is arithmetic: twelve goals, four free evenings a week, and a life that keeps happening. Pick three goals for 2027, maybe four. Finish the GTA 6 story at your own pace — it launched on 19 November 2026, so plenty of us are still mid-Leonida. Clear two backlog games you genuinely miss. Try one genre you always bounce off. That is a year with shape, not a second job.",
        "Write down why each goal made the list. 'Finish the story because I want to see where Jason and Lucia end up' survives a busy month. 'Play more' does not. When motivation dips — it will — the reason is what gets you back to the sofa, not the number."] },
      { heading: "Make the pace fit your actual week", body: [
        "A goal without a pace is a wish. Estimate the hours honestly, then divide by the weeks you will realistically play, not the weeks on the calendar. Holidays, illness and overtime eat a month a year without asking. Our [Completion Pace Calculator](/tools/completion-pace) turns a target and a deadline into sessions per week, and the [Backlog Planner](/tools/backlog-planner) does the same for a shelf of unfinished games. If the maths says five nights a week and you have two, shrink the goal now, while it is still a choice.",
        "Short sessions count. Twenty focused minutes with a manual save at the end beats waiting for a free Saturday that never arrives. Our [short session play guide](/guides/short-session-play-guide) is built for exactly that rhythm, and the [Session Planner](/tools/session-planner) turns goal hours into a weekly shape you can keep."] },
      { heading: "Track lightly, review quarterly", body: [
        "You do not need a spreadsheet with conditional formatting, unless that genuinely brings you joy. A note on your phone — game, date, one line about where you stopped — is enough to restart without the 'wait, what was I doing' tax. Our [completionist journal method](/guides/completionist-journal-method) shows a light-touch version that completion hunters swear by, and it works just as well for three modest goals.",
        "Review every few months, briefly and without judgement. Ahead of pace? Lovely. Behind? Adjust the target or the deadline; do not quietly double next month's sessions to punish yourself. A goal you renegotiate is still a goal. A goal you abandon because February went sideways teaches you to stop setting them, which is the only real failure here."] },
      { heading: "Leave room for play that is not progress", body: [
        "The fastest way to kill a gaming year is to make every session serve a target. Some evenings should just be a drive along the coast with the radio on, a photo mode wander, a co-op mess-about with a friend. That unstructured play is not falling behind; it is the reason the goals exist. Our [hundred percent planning guide](/guides/hundred-percent-planning) makes the same point for completionists: the percentage serves the fun, never the other way round.",
        "So set the three goals, do the honest maths, and then hold the plan loosely. By December 2027 you will have finished things, dropped something that stopped being fun — good — and probably fallen for a game that was not on any list. That is not a failed plan. That is a year of playing well."] },
    ],
    tips: ["Pick three or four goals for 2027, not twelve.", "Write down why each goal matters; reasons outlast motivation.", "Divide hours by realistic weeks, not calendar weeks.", "Review quarterly and renegotiate instead of abandoning.", "Keep some sessions goal-free. Play is the point."],
    faqs: [
      { q: "How many gaming goals should I set for a year?", a: "Three or four is plenty for most schedules. Fewer goals with an honest weekly pace beat a long list abandoned by February." },
      { q: "What if I fall behind by spring?", a: "Shrink the target or move the deadline at a quarterly review. Doubling future sessions to catch up usually ends the goal entirely." },
      { q: "Should every session work toward a goal?", a: "No. Unstructured play — a drive, photo mode, time with friends — keeps gaming fun. Goals should serve that, not replace it." },
    ],
    related: ["completionist-journal-method", "trophy-achievement-planning", "hundred-percent-planning", "challenge-run-planning-guide", "dropping-a-game-without-guilt-guide"],
    sources: [{ label: "Rockstar Games (official publisher site)", url: "https://www.rockstargames.com/" }],
  },
];
