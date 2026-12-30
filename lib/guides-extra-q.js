// ============================================================
// GUIDES EXTRA Q - daily batch, 24 December 2026 (afternoon).
// Original English writing only. General advice and verified
// facts only; nothing invented about missions, codes or stats.
// ============================================================

export const guidesExtraQ = [
  {
    slug: "controller-stick-tension-and-grips-guide",
    title: "Controller Stick Tension: Find Your Feel",
    description: "Sticks that feel too loose or too stiff change how driving and aiming feel. Here's how to judge tension, grips and height without buying blind.",
    category: "Settings", published: "24 December 2026", updated: "24 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Loose, stiff, or just unfamiliar?", body: [
        "Give a new pad a week before you judge it. Hands learn fast, and plenty of 'this stick is wrong' complaints quietly disappear once your thumbs stop expecting the old resistance. That said, real mismatches exist. If you're constantly overshooting gentle steering corrections, or your thumb aches after twenty minutes of holding a half-tilt, something about the setup deserves a look.",
        "Separate tension from sensitivity first, because they get blamed for each other. Sensitivity is software: how far the game turns for a given tilt. Tension is physical: how hard the stick pushes back against your thumb. Our [aim assist and camera settings guide](/guides/aim-assist-and-camera-settings-guide) covers the software side. If changing sensitivity fixes the overshoot, you never had a tension problem."] },
      { heading: "What taller sticks and grips actually do", body: [
        "A taller stick cap gives your thumb a longer lever. Small movements at the top become smaller angles at the base, which many players find steadier for fine aiming and gentle driving lines. The trade-off is reach: the stick travels further, and quick full-tilt flicks take a touch longer. Shorter, wider caps do the opposite — snappier, less precise, easier on smaller hands.",
        "Rubber grips solve a different problem: slip. If your thumb slides off during long drives, especially in a warm room, a textured cap helps more than any setting. Try the cheapest reversible option first. Caps pop on and off in seconds, so an evening with a taller right stick tells you more than a week of reading opinions. Our [controller grip and comfort guide](/guides/controller-grip-and-comfort-ergonomics) goes deeper on hand size and cramp."] },
      { heading: "When the stick itself is the problem", body: [
        "Wear changes feel before it causes outright drift. A stick that's gone noticeably looser than its partner, grinds, or doesn't spring back to centre cleanly is telling you something. Compare left and right with the console off: push each to the edge, let go, and listen. They should feel like siblings, not strangers.",
        "If one stick wanders on its own in menus, that's drift, and caps won't save it — work through our [controller drift and deadzone guide](/guides/controller-drift-and-deadzone-guide) instead. And before opening anything up, check the warranty. A pad inside its term is the manufacturer's problem, not a weekend project."] },
      { heading: "A simple test before you spend", body: [
        "Pick one repeatable drive — the same stretch of road, the same car if you can — and run it three ways: stock caps, a taller cap on the steering stick, then back to stock. Note where you clip kerbs or overcorrect. Ten minutes of that beats guessing, and it costs nothing if a friend can lend you a cap set.",
        "Buy for the problem you proved, not the one a video described. Slip means grips. Overshoot after sensitivity tweaks means height. Ache means check your grip and session length first; our [healthy session planning guide](/guides/healthy-session-planning) is blunt about breaks for a reason. The [Sensitivity Converter](/tools/sensitivity-converter) helps if you're carrying settings between games while you experiment."] },
    ],
    tips: ["Give a new pad a week before judging its sticks.", "Fix sensitivity in software before blaming physical tension.", "Taller caps steady fine movements; shorter caps flick faster.", "Compare both sticks with the console off to spot wear.", "Check warranty before opening a drifting pad."],
    faqs: [
      { q: "Do taller stick caps help driving?", a: "They can. The longer lever makes small steering corrections easier to meter, though full-tilt turns take slightly longer. Test on one repeatable drive before committing." },
      { q: "Can grips fix stick drift?", a: "No. Drift is the sensor reporting movement that isn't happening. Grips fix your thumb slipping, which is a different fault entirely." },
      { q: "Why does one stick feel looser than the other?", a: "Usually wear, since the left stick works harder in most games. A big difference, grinding, or weak return to centre points to a repair or warranty claim." },
    ],
    related: ["controller-drift-and-deadzone-guide", "aim-assist-and-camera-settings-guide", "controller-grip-and-comfort-ergonomics", "controller-cleaning-and-care-guide"],
    sources: [{ label: "PlayStation (official store)", url: "https://www.playstation.com/" }, { label: "Xbox (official store)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "headset-mic-echo-fix-guide",
    title: "Headset Mic Echo? Fix It in Minutes",
    description: "Friends hearing themselves twice usually means your mic is picking up your speakers or TV. Work through the likely causes in order and stop the echo.",
    category: "Settings", published: "24 December 2026", updated: "24 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Echo almost always means a loop", body: [
        "When your friends hear their own voices coming back, sound is completing a circle: out of a speaker, into a microphone, back to them. Your headset mic might be catching the TV, a soundbar might be playing chat audio your mic can hear, or a second device in the room — a phone on the same call, a laptop left open — is doing the picking up. Find the loop and the echo dies.",
        "Start with the simplest test. Mute your mic and ask if the echo stops. If it does, the loop runs through your setup. If it doesn't, someone else in the party has the problem and has been blaming you unfairly. It happens more often than anyone admits."] },
      { heading: "Check where chat audio is going", body: [
        "Consoles can send voice chat to the headset, the TV, or both. 'Both' is the classic echo recipe: chat plays from the TV speakers, your mic hears it, and your friends get an encore. Set chat output to headset only and test again. Our [audio and headset setup guide](/guides/audio-headset-setup) shows where those options usually live.",
        "While you're in settings, look at mic monitoring or sidetone. A little of your own voice in your ears is helpful; too much, combined with a sensitive mic, can feed back. Turn it down a notch rather than off, then make a test call. Change one thing at a time or you'll never know what fixed it."] },
      { heading: "Mic position and room tricks", body: [
        "A boom mic should sit near the corner of your mouth, not directly in front of it, and definitely not pointing at the TV. If your headset mic is built into the earcup, keep the TV volume honest — chat through speakers at high volume will find its way in. Lowering speaker volume five points often does what an hour of settings-diving couldn't.",
        "Hard rooms bounce sound around. A mic in a tiled, echoey space picks up reflections even from a headset at moderate volume. Soft furnishings help, but so does simply sitting closer to the screen and turning things down. Our [voice chat privacy and etiquette guide](/guides/voice-chat-privacy-and-etiquette) covers the social side, including the mute button's many virtues."] },
      { heading: "If it still echoes, isolate the gear", body: [
        "Swap one piece at a time. A wired connection instead of Bluetooth. A different headset, even the cheap bundled one. The controller's built-in mic if yours has one. Each swap that changes nothing rules a suspect out, and the swap that fixes it names the culprit.",
        "Also check for a second live mic you forgot: a streaming setup, a camera, a phone propped nearby running the same party app. Our [streaming and recording setup guide](/guides/streaming-and-recording-setup-guide) warns about exactly this. Once it's fixed, note what did it. Echo loves to return after updates reset an audio option, and future-you will want the shortcut."] },
    ],
    tips: ["Mute your mic first to check the echo is really yours.", "Send chat audio to the headset only, never TV and headset.", "Lower sidetone a notch instead of switching it off.", "Keep the boom mic at the corner of your mouth.", "Hunt for forgotten second mics: phones, laptops, cameras."],
    faqs: [
      { q: "Why do friends hear themselves through my mic?", a: "Your mic is picking up chat audio from speakers or a TV and sending it back. Route chat to your headset only and lower speaker volume." },
      { q: "Can Bluetooth cause mic echo?", a: "Bluetooth adds delay, which makes any loop more obvious, but the loop itself is still sound reaching a mic. Test wired to separate delay from echo." },
      { q: "Did an update bring the echo back?", a: "Possibly. Updates sometimes reset audio output choices. Recheck where chat audio is routed before changing anything else." },
    ],
    related: ["audio-headset-setup", "voice-chat-privacy-and-etiquette", "tv-audio-delay-lip-sync-guide", "streamer-privacy-and-safety-guide"],
    sources: [{ label: "PlayStation (official store)", url: "https://www.playstation.com/" }, { label: "Xbox (official store)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "monitor-arm-buying-safety-guide",
    title: "Buying a Monitor Arm Without Regrets",
    description: "A monitor arm frees desk space and fixes your viewing height, but only if it fits your screen, desk and VESA mount. Check these things before ordering.",
    category: "Buying Guide", published: "24 December 2026", updated: "24 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Weight first, everything else second", body: [
        "Arms are rated for a weight range, and both ends matter. Too heavy and the screen sags or slowly sinks; too light for a stiff gas-spring arm and it floats up no matter how you adjust it. Weigh your monitor honestly — the figure on the box often excludes the stand, which is what you want, since the stand comes off. Add anything mounted to the screen itself.",
        "Leave headroom. An arm rated exactly at your monitor's weight lives its life at the limit, and limits are where creaks and drift start. Our [Monitor Arm Load Checker](/tools/monitor-arm-load-checker) turns your numbers into a load percentage so you can see the margin before money moves."] },
      { heading: "VESA, desk thickness and the clamp", body: [
        "Check the VESA pattern on the back of your monitor — the square of screw holes, commonly 75×75 or 100×100 mm — and confirm the arm's plate matches. Some screens hide the holes under a cover or curve away from flat plates; the manual will say. No VESA holes at all means an adapter bracket or a different plan, and it's better to learn that before the parcel arrives.",
        "Then measure your desk. Clamp arms need a thickness range and a clear edge; glass tops, very thin boards and desks with a raised back panel can all refuse a clamp. Grommet mounts use a cable hole instead, if you have one in the right place. Our [desk cable management guide](/guides/desk-cable-management-guide) pairs well here, since an arm changes where every cable wants to run."] },
      { heading: "Reach, height and where the screen ends up", body: [
        "An arm that can't bring the screen close enough, or park it high enough, is furniture you fight daily. Think about your seating position and the viewing distance you actually like — our [viewing distance calculator](/tools/viewing-distance-calculator) and [monitor height calculator](/tools/monitor-height-calculator) give starting numbers. Deep desks need longer reach; shallow desks need an arm that folds back without pushing the screen into your face.",
        "Check the tilt and swivel ranges too, especially if you share the screen or watch from a bed or sofa at an angle. And if a console lives under the monitor, confirm the arm's pole or clamp won't steal its ventilation space. The [Desk Space Planner](/tools/desk-space-planner) helps you sketch the footprint before drilling anything."] },
      { heading: "Fit it slowly, then trust it gradually", body: [
        "Assembly is a two-person job if the screen is large, whatever the leaflet claims. Tighten the clamp properly, use the supplied screws for the VESA plate rather than near-enough ones from a drawer, and support the monitor while you adjust the tension for the first time. Gas springs can shove a light screen upward with surprising enthusiasm.",
        "For the first week, park the screen over the desk rather than over the floor edge, and check the clamp hasn't crept. If anything sags, slips or groans, stop and recheck the weight rating instead of tightening blindly. Wall-mounting instead? Our [TV stand and wall mount safety guide](/guides/tv-stand-wall-mount-safety-guide) covers studs, anchors and knowing when to call a professional."] },
    ],
    tips: ["Stay inside the arm's weight range, with headroom.", "Confirm the VESA pattern before ordering anything.", "Measure desk thickness and edge clearance for the clamp.", "Check reach against your real seating distance.", "Support the screen while adjusting tension the first time."],
    faqs: [
      { q: "What if my monitor has no VESA holes?", a: "You'll need a compatible adapter bracket or a different stand. Check the manual first — holes are sometimes hidden under a removable cover." },
      { q: "Can a clamp arm damage a desk?", a: "It can mark soft wood or crack glass and thin boards if overtightened or badly matched. Stay within the stated thickness range and use any protective pads supplied." },
      { q: "Why does my screen keep sinking?", a: "Usually the monitor is near or over the arm's weight limit, or the tension needs adjusting. Recheck the true weight, including anything attached to the screen." },
    ],
    related: ["desk-cable-management-guide", "tv-stand-wall-mount-safety-guide", "playing-in-a-small-room-setup", "monitor-vs-tv-for-console-gaming"],
    sources: [{ label: "PlayStation (official store)", url: "https://www.playstation.com/" }, { label: "Xbox (official store)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "organising-clips-and-photos-guide",
    title: "Organise GTA 6 Clips Before They Pile Up",
    description: "Hundreds of screenshots and clips turn into a storage problem fast. A simple naming and sorting habit keeps the good ones findable and the drive calm.",
    category: "Gameplay & Systems", published: "24 December 2026", updated: "24 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "The pile-up happens quietly", body: [
        "Nobody decides to hoard four hundred clips. It happens one 'I'll sort that later' at a time, until the capture gallery is a swamp and the console starts asking for space at the worst moment — usually mid-update. The fix isn't a grand weekend project. It's a small routine you repeat while the pile is still small.",
        "Start by knowing what your captures cost. Short clips feel free; a month of them isn't. Our [Capture Storage Estimator](/tools/capture-storage-estimator) turns bitrate and minutes-per-week into gigabytes, which tends to concentrate the mind wonderfully."] },
      { heading: "Name things like future-you is a stranger", body: [
        "Future-you will not remember what 'clip_284' contains. Where your platform allows renaming or moving captures into albums, use a plain pattern: date, place or activity, and one word for why you kept it. 'Dec-visit-vice-city-sunset' beats any clever system you'll abandon by February.",
        "Keep the categories few. Favourites, funny moments, progress proof, and everything else is plenty for most players. The moment sorting needs a flowchart, it stops happening. Our [screenshots and clips guide](/guides/screenshots-and-clips-guide) covers capture settings; this is about what happens after the button press."] },
      { heading: "A ten-minute weekly tidy", body: [
        "Once a week, or after any long session, scroll the new captures and delete ruthlessly. Blurry, duplicated, accidental — gone. Mark the keepers, move them to their album, and back up the ones you'd genuinely miss. Ten honest minutes beats a two-hour purge you keep postponing.",
        "Backups matter because consoles fail and accounts get locked. Copy favourites to a USB drive or cloud folder you control, and check the copies open. Our [cloud saves and backups guide](/guides/cloud-saves-and-backups-guide) makes the same point about saves; photos deserve the same respect, especially the ones with friends in them."] },
      { heading: "Sharing without the spoiler headache", body: [
        "Before posting a clip, watch it once with fresh eyes. Story details, other players' usernames, your own notifications popping up mid-frame — all easy to miss and awkward to retract. Trim the start and end; most clips are five good seconds wearing twenty seconds of nothing.",
        "If you play spoiler-free, be careful where you share and what you browse in return. Our [spoiler-safe social media muting guide](/guides/spoiler-safe-social-media-muting-guide) and [photo mode composition basics](/guides/photo-mode-composition-basics) cover both sides of that. And keep an eye on total storage with the [Storage Planner](/tools/storage-planner) so captures never crowd out the game itself."] },
    ],
    tips: ["Delete blurry and duplicate captures the same week.", "Use a plain date-place-reason naming pattern.", "Keep categories few enough that sorting stays easy.", "Back up favourites somewhere you control, and test copies.", "Watch a clip fully before sharing it anywhere."],
    faqs: [
      { q: "How much space do clips really take?", a: "It depends on resolution, bitrate and length, which is why guessing fails. The Capture Storage Estimator works it out from your own numbers." },
      { q: "Should I keep every screenshot?", a: "Keep the ones you'd look at again. A small, sorted favourites album is worth more than a thousand unsorted captures you'll never open." },
      { q: "What's the safest backup for captures?", a: "A copy you control — USB drive or your own cloud folder — that you've actually opened to verify. One copy on the console is no backup at all." },
    ],
    related: ["screenshots-and-clips-guide", "photo-mode-composition-basics", "storage-download-management", "spoiler-free-playing", "clip-editing-workflow-guide"],
    sources: [{ label: "PlayStation (official store)", url: "https://www.playstation.com/" }, { label: "Xbox (official store)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "session-notes-that-actually-help-guide",
    title: "Session Notes That Actually Help You",
    description: "One honest line after each session beats a notebook you'll never open. Here's a tiny notes habit that makes returning to Leonida easy, even weeks later.",
    category: "Beginner", published: "24 December 2026", updated: "24 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Why you forget, and why that's normal", body: [
        "A big open world throws names, places and half-finished plans at you faster than memory files them. Come back after a busy fortnight and the map is familiar but the thread is gone: what were you saving for, which lead were you following, why is that marker there? That's not a you problem. It's a notes problem, and it has a cheap fix.",
        "The trick is keeping the note so small you actually write it. One line, maybe two, in your phone or a scrap by the console, written before you switch off. Grand journals die by week two. One line survives."] },
      { heading: "The three things worth writing", body: [
        "Where you stopped, what you meant to do next, and anything that confused you. That's the whole template. 'Saved outside the garage, story mission next, still short on cash for upgrades' tells future-you everything needed to sit down and play instead of wandering menus.",
        "Add numbers when they matter: your rough money balance, a savings target, how a setting change felt. Our [money planning guide](/guides/money-planning-guide) and the [Money Planner](/tools/money-planner) pair nicely with a note that says what the target was and why. Context is the part memory drops first."] },
      { heading: "Notes for completionists and explorers", body: [
        "If you're chasing 100%, your notes graduate from one line to a light log: which category you worked on, what's left in it, anything you spotted but didn't finish. Our [completionist journal method](/guides/completionist-journal-method) builds that out properly, and the [Progress Tracker](/tools/progress-tracker) holds the percentages so your notes can hold the story.",
        "Explorers should note places, not just tasks. A street that looked interesting, a viewpoint worth returning to at sunset — those are the notes that turn free-roam into a tour instead of a loop. The [map exploration journal guide](/guides/map-exploration-journal) shows how little structure that needs."] },
      { heading: "Make returning effortless", body: [
        "Read your last note before you press continue. Thirty seconds, that's all. It reloads your intentions, and the first ten minutes of the session stop being archaeology. If the note says you were mid-mission and tense, you'll also know to save first — our [manual save and missables guide](/guides/manual-save-missables-guide) explains why that habit matters.",
        "Been away a month? Your notes are the bridge back, and our [returning after a break guide](/guides/returning-after-a-break-guide) walks the rest of the way: controls refresher, settings check, one gentle session. Write the line tonight. Future-you, controller in hand, will be quietly grateful."] },
    ],
    tips: ["One or two lines, written before you switch off.", "Note where you stopped and what comes next.", "Record money targets with the reason behind them.", "Read the last note before pressing continue.", "Keep the system small enough to survive busy weeks."],
    faqs: [
      { q: "Where should I keep session notes?", a: "Wherever you'll actually open them: phone notes, a notebook by the console, or a document. The best system is the one still alive in a month." },
      { q: "Isn't the game's own journal enough?", a: "It tracks objectives, not your intentions. Your note records why you were doing something, which is the part that evaporates between sessions." },
      { q: "What if I only play once a week?", a: "Then notes help you most of all. A single line bridges a seven-day gap better than any amount of menu-diving at the start of a session." },
    ],
    related: ["returning-after-a-break-guide", "completionist-journal-method", "first-week-play-plan", "manual-save-missables-guide"],
    sources: [{ label: "Rockstar Games (official publisher site)", url: "https://www.rockstargames.com/" }, { label: "PlayStation (official store)", url: "https://www.playstation.com/" }],
  },
];
