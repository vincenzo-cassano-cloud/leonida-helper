// ============================================================
// GUIDES EXTRA I - daily batch, 16 December 2026.
// Original English writing only. General advice and verified
// facts only; nothing invented about missions, codes or stats.
// Settings mentioned conditionally ("if the option exists")
// because exact menus differ by game, console and TV.
// ============================================================

export const guidesExtraI = [
  {
    slug: "tv-game-mode-and-input-lag-guide",
    title: "GTA 6 TV Game Mode and Input Lag Guide",
    description: "Steering feels half a beat late? Your TV may be polishing the picture instead of showing it. Here's how Game Mode helps, and what it quietly turns off.",
    category: "Settings", published: "16 December 2026", updated: "18 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Why the picture can lag behind your thumbs", body: [
        "A modern TV does a lot of quiet work before it shows you a frame. It smooths motion, cleans up noise, sharpens edges and sometimes invents in-between frames to make films look fluid. Lovely for a movie. For a game, every one of those tricks takes time, and time is the one thing you feel straight away: you push the stick, and the car answers a fraction later than it should.",
        "That delay has a name — input lag — and it is not the same as a slow frame rate. The game can be running perfectly while the TV holds each frame back for processing. If driving feels like steering through syrup but menus and cutscenes look fine, suspect the TV before you blame the console. Our [FPS and frame time calculator](/tools/fps-frame-time-calculator) explains the frame side of the picture if you want the numbers."] },
      { heading: "Game Mode is the one switch that matters most", body: [
        "Nearly every TV sold in the last decade has a Game Mode, sometimes buried under picture settings, sometimes offered automatically when a console is detected. Turning it on tells the TV to skip most of its processing and show frames as they arrive. The difference is usually obvious within a minute of driving around: turns feel connected again, and aiming stops overshooting.",
        "Some sets also support automatic low-latency switching, where the console asks the TV to engage Game Mode by itself. If yours does, great — leave it on and forget about it. If it doesn't, the manual switch is worth the thirty seconds it takes. One warning: Game Mode is often stored per HDMI input, so a console moved to a different socket may quietly lose it. That catches people out after rearranging the living room."] },
      { heading: "What you give up, and how to claw some back", body: [
        "Game Mode is not free. Motion smoothing goes, some sharpening goes, and on cheaper sets the picture can look a touch flatter or noisier than the film preset you were used to. That is the trade, and for playing it is almost always worth it. But you can usually re-tune brightness, contrast and colour inside Game Mode itself, so don't accept a washed-out picture as the price of responsiveness.",
        "Work through it in order. Set the TV to Game Mode first, then adjust the picture controls within that mode, using a scene with both bright sky and dark shadow. Our [TV picture calibration guide](/guides/tv-picture-calibration-guide) walks through that order properly, and the [best settings guide](/guides/best-settings-general-guide) covers the console side. Changing settings in the film preset and then switching modes just throws your work away."] },
      { heading: "When Game Mode still doesn't fix it", body: [
        "If things still feel late with Game Mode on, check the chain between console and screen. An old soundbar or AV receiver passing video through can add delay, and so can some capture devices. Plug the console straight into the TV for one session and compare. If the lag vanishes, you've found your culprit and can decide whether the convenience is worth it.",
        "Also check the basics before buying anything: a different HDMI cable (any decent modern one will do), the correct input, and whether the TV has a firmware update waiting. And be honest about expectations — a big living-room TV will rarely feel quite as instant as a desk monitor. If that gap bothers you, our [monitor versus TV guide](/guides/monitor-vs-tv-for-console-gaming) weighs the trade properly."] },
      { heading: "A five-minute before-and-after test", body: [
        "Pick one repeatable moment you can replay: the same corner, the same menu scroll, or the same slow turn in an empty street. Try it with your current picture preset and note how late the response feels, then switch Game Mode on and repeat it straight away. Keeping the test identical matters, because memory is generous; side by side, the difference between a processed picture and a direct one is usually easier to judge.",
        "If the second run feels connected but looks washed out, don't switch back yet. Re-tune brightness and colour inside Game Mode, then run the corner once more. If it still feels late, test the console plugged straight into the TV and compare again. That sequence separates three different problems — processing delay, picture settings, and the HDMI chain — without buying a cable first. Write down which input you used, too, because moving the console later can undo the whole comparison. Our [best settings guide](/guides/best-settings-general-guide) helps you order the console-side checks. If the picture still drops out after all this, our [HDMI cable buying guide](/guides/hdmi-cable-buying-guide) separates cable faults from port and setting problems."] },
    ],
    tips: ["Turn on Game Mode before touching any other picture setting.", "Game Mode is often per HDMI input — recheck it after moving cables.", "Re-tune brightness and colour inside Game Mode, not the film preset.", "Test with the console plugged straight into the TV to rule out a receiver.", "Motion smoothing is for films. Leave it off while playing."],
    faqs: [
      { q: "Does Game Mode make the picture worse?", a: "It turns off processing like motion smoothing, so the picture can look flatter at first. Re-adjust brightness, contrast and colour inside Game Mode and most people stop noticing within an evening." },
      { q: "How do I know if input lag is my problem?", a: "If the game looks smooth but your inputs feel delayed — steering answers late, aiming overshoots — that's the classic sign. Try Game Mode and compare the same corner twice." },
      { q: "Do I need a special HDMI cable for low lag?", a: "Usually not. Any decent modern cable in good condition is fine for a console. A damaged or very old cable is worth swapping, but expensive cables don't remove processing delay." },
    ],
    related: ["tv-picture-calibration-guide", "monitor-vs-tv-for-console-gaming", "best-settings-general-guide"],
    sources: [{ label: "PlayStation (official)", url: "https://www.playstation.com/" }, { label: "Xbox (official)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "save-file-naming-and-version-notes",
    title: "GTA 6 Save Names and Version Notes Guide",
    description: "Three saves, no idea which is which, and one of them matters. A simple naming habit and a two-line note stop you overwriting the playthrough you cared about.",
    category: "Gameplay & Systems", published: "16 December 2026", updated: "18 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "The overwrite you only make once", body: [
        "Everyone who plays long games has a story about the save they destroyed. It usually goes like this: a list of near-identical slots, a tired evening, one confident press of the wrong button. The save you wanted is now a copy of the save you didn't, and no amount of staring at the screen brings it back.",
        "The fix is boring, which is exactly why it works. Treat each slot as having a job, and write down what that job is. Our [manual save and missables guide](/guides/manual-save-missables-guide) explains why multiple slots matter at all; this guide is about knowing which slot is which when you're half asleep on a Sunday night."] },
      { heading: "Give every slot a job, then a name", body: [
        "A setup that works for most people: one main save you play from, one backup from a few hours earlier, and one 'before the big decision' slot you only touch deliberately. If the game lets you name saves, use short labels with the date or a plain description — 'main', 'before choice', 'backup Tue'. If it doesn't, the slot number plus a note does the same job.",
        "The [Save Slot Planner](/tools/save-rotation) helps you lay this rotation out before you start, including how often to refresh the backup. Whatever pattern you pick, the rule that saves people is simple: never overwrite the backup and the main save in the same session. One of them should always be yesterday's version of your progress."] },
      { heading: "The two-line note that future-you will thank you for", body: [
        "Names alone go stale. 'Backup' tells you nothing in three weeks. So keep a tiny note — phone, notebook, whatever you'll actually open — with two lines per slot: where you are in plain words, and what you planned to do next. No spoilers needed, just enough to recognise the moment. 'Slot 2: finished the long drive, about to spend money, don't overwrite' beats any clever system.",
        "Update the note when you make a deliberate backup, not every session. That keeps it a thirty-second habit instead of homework. This pairs well with the journal approach in our [completionist journal guide](/guides/completionist-journal-method), but honestly, a notes app and honesty about your own memory will carry you a long way."] },
      { heading: "Backups beyond the console", body: [
        "Slot discipline protects you from yourself. It does not protect you from a dead drive, a lost console, or a child helpfully tidying up your saves. That's what cloud saves and exports are for, where your platform offers them — our [cloud saves and backups guide](/guides/cloud-saves-and-backups-guide) covers the options and their limits.",
        "One habit ties it together: before a long break, a house move, or lending the console to anyone, refresh the backup slot, check the cloud copy is current, and update your two-line note. Returning players lose more progress to confusion than to corruption. Knowing which save is the real one is half the battle won before you press a button."] },
      { heading: "A worked example you can copy tonight", body: [
        "Say slot one is your main save from tonight, slot two is last Sunday's backup, and slot three sits just before a choice you haven't made yet. Your note needs only three short lines: '1 main, Tue, continue exploring'; '2 backup, Sun, do not overwrite'; '3 before choice, decide after work.' Dates do the heavy lifting here. They tell you instantly which save is newest, which is safest, and which one deserves a proper pause before you touch it.",
        "Then set one rule for tired evenings: if the note and the screen disagree, stop and save nothing until you've worked out why. That pause feels fussy once and saves a playthrough later. Refresh the backup only after a session you're happy with, never in the same sitting as a risky experiment or a spending spree. The [manual save and missables guide](/guides/manual-save-missables-guide) explains which moments deserve that protected slot in the first place, so your note and your slots stay in step."] },
    ],
    tips: ["Give each slot a job: main, backup, before-the-big-choice.", "Never overwrite main and backup in the same session.", "Keep a two-line note per slot: where you are, what's next.", "Update the note when you back up, not every session.", "Refresh everything before a break, a move, or lending the console."],
    faqs: [
      { q: "How many save slots do I actually need?", a: "Three covers most people: a main save, an older backup, and one slot kept before big decisions. More than that tends to create the confusion you were trying to avoid." },
      { q: "The game won't let me name saves. Now what?", a: "Use slot numbers in a note on your phone instead. 'Slot 2 = backup, Tuesday, before spending' is just as clear as a name, as long as the note stays current." },
      { q: "Is a backup slot the same as a cloud save?", a: "No. A backup slot protects against overwriting and bad decisions. A cloud save protects against losing the console or its drive. You want both, for different disasters." },
    ],
    related: ["manual-save-missables-guide", "cloud-saves-and-backups-guide", "second-playthrough-planning"],
  },
  {
    slug: "buying-a-second-controller-guide",
    title: "GTA 6 Second Controller Buying Guide",
    description: "A spare pad sounds like a luxury until yours dies mid-evening or a guest is watching you play. When a second controller is worth it, and what to check first.",
    category: "Buying Guide", published: "16 December 2026", updated: "18 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "The two honest reasons to own a spare", body: [
        "Reason one: batteries. A controller that dies at 10pm ends the session unless you enjoy playing tethered to a short cable, and playing while charging is nobody's idea of comfort. A charged spare turns a dead pad into a ten-second swap. Reason two: people. The moment a partner, sibling or friend wants to join in or take turns, one controller becomes a queue.",
        "If neither happens in your house — you play alone, in short sessions, and charge the pad after — a second controller is genuinely optional. Spend the money on the game instead. This guide is for everyone nodding at the battery story. Our [controller battery and charging guide](/guides/controller-battery-and-charging-guide) covers making one pad last longer, which is the cheaper fix to try first."] },
      { heading: "Compatibility is where people waste money", body: [
        "Controllers are not universal, and the box art is not always helpful. Check that the pad is made for your exact console generation, not just the brand. A last-generation controller may work for some things and not others, or not at all, depending on the platform — the console maker's own support pages state this plainly, so read them before ordering rather than after.",
        "Third-party pads deserve a fair hearing but a careful one. Some are excellent value; others have mushy sticks, short battery life, or features missing that games assume you have, like motion sensing or a proper headphone jack. Read recent reviews from people playing the same kind of games you play, and buy from somewhere with painless returns. A bargain you can't send back isn't one."] },
      { heading: "Standard, fancy, or the one that matches?", body: [
        "For a spare, the standard official controller is usually the sweet spot: same feel as your main pad, full feature support, and a price that doesn't sting. Premium pads with extra buttons and swappable sticks make sense as a main controller for someone who plays daily — as a backup that lives in a drawer, that money mostly sits there.",
        "One small thing that pays off: get the spare in a different colour. It sounds silly until you're grabbing pads in a dim room, or trying to remember which one was charged. Colour-coding also ends the 'you took my controller' argument before it starts, which our [couch play etiquette guide](/guides/couch-play-etiquette) would surely approve of."] },
      { heading: "Charging two pads without the cable nest", body: [
        "Two controllers need a charging routine or you'll own two flat pads instead of one. The simplest system: one plays, one charges, swap when needed. A charging dock looks tidy and genuinely helps habits, but a single cable and a fixed spot by the TV works nearly as well for far less money.",
        "Whatever you choose, charge the spare fully before a planned game night, not during it. And if a second pad is part of a bigger setup spend, run the whole list through the [Budget Splitter](/tools/budget-splitter) first — controller, headset, storage and game add up faster than people expect. Our [headset and accessories buying guide](/guides/headset-and-accessories-buying-guide) covers the rest of that list."] },
      { heading: "Try the one-week test before spending", body: [
        "Before spending, borrow a compatible spare for a week if a friend or sibling can spare one, or simply log every time your only pad runs low. Note the time, what you were doing, and whether a cable would have solved it. Three flat-battery evenings in a week is a clear buy signal. One low-battery warning that a ten-minute charge fixed is not; it points to habit, not hardware, and habits are cheaper to change.",
        "Compare that log with the price of the standard official pad, then ask what else the same money would cover — storage, a headset, or part of the game itself. If guests are the real reason, count actual game nights in the last two months rather than imagined ones. Our [controller battery and charging guide](/guides/controller-battery-and-charging-guide) is worth trying during that test week, because a better charging spot by the sofa sometimes removes the problem entirely for free."] },
    ],
    tips: ["Buy a spare for batteries or guests — otherwise it's optional.", "Check exact console generation compatibility on official pages first.", "Third-party pads: recent reviews and painless returns, or skip.", "A different colour ends the which-pad-is-charged guessing.", "One plays, one charges. That's the whole system."],
    faqs: [
      { q: "Is a second controller worth it for solo players?", a: "Only if battery deaths regularly end your sessions. If you charge after playing and sessions are short, one pad is fine and the money is better spent elsewhere." },
      { q: "Will my old console's controller work on the new one?", a: "Sometimes partly, sometimes not at all — it depends on the platform and the game. Check the console maker's official support pages for your exact models before assuming." },
      { q: "Are third-party controllers a false economy?", a: "Not always, but the risk is real: weaker sticks, shorter battery, missing features. Buy where returns are easy, and treat a price far below the official pad as a question, not a gift." },
    ],
    related: ["controller-battery-and-charging-guide", "headset-and-accessories-buying-guide", "couch-play-etiquette", "wired-vs-wireless-controller-guide", "buying-used-accessories-checklist"],
    sources: [{ label: "PlayStation (official)", url: "https://www.playstation.com/" }, { label: "Xbox (official)", url: "https://www.xbox.com/" }],
  },
  {
    slug: "playing-in-a-small-room-setup",
    title: "GTA 6 Small Room Gaming Setup Guide",
    description: "A big open-world game in a small room is a distance, heat and cable problem before it's a picture problem. Set the room up right and the game feels bigger.",
    category: "Settings", published: "16 December 2026", updated: "18 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "Distance first: you may be sitting too close", body: [
        "Small rooms push you close to the screen, and close is not always better. Sit too near a large TV and you start turning your head to follow the action, text at the edges sits outside your comfortable view, and the picture can feel oddly tiring after an hour. The fix is rarely a smaller TV — it's knowing the distance your screen size actually wants.",
        "Measure from your eyes to the screen where you really sit, not where the sofa ideally goes. Then run the numbers through our [Viewing Distance Calculator](/tools/viewing-distance-calculator). If you're well inside the comfortable range, even half a metre back — sofa against the wall, TV on a lower stand — can change how the game feels. The [monitor versus TV guide](/guides/monitor-vs-tv-for-console-gaming) helps if a desk setup fits the room better."] },
      { heading: "Heat and air in a room with the door shut", body: [
        "Consoles move a surprising amount of warm air, and a small room with the door closed for privacy heats up fast. You'll feel it before the console complains: stuffy air, a louder fan, shorter patience. Give the console clear space on all sides, keep it out of closed cabinets, and don't stack anything on top of it.",
        "Our [console ventilation and dust guide](/guides/console-ventilation-and-dust-guide) goes deeper, but the small-room version is simple: air in, air out, nothing blocking either. If the room has one window, cracking it during long sessions does more than any accessory. Comfort is a setting too, even if it isn't in a menu."] },
      { heading: "Sound without annoying the whole house", body: [
        "Small rooms and thin walls make TV speakers a negotiation. Dialogue gets lost at low volume, then an explosion reminds the neighbours you exist. If the game or console offers a night or dynamic-range setting, try it — it lifts quiet sounds and tames loud ones, which is exactly the small-room problem. Subtitles help more than pride admits; our [subtitles and language guide](/guides/subtitles-and-language-options) covers making them readable.",
        "Headphones are the other honest answer, especially late. A comfortable pair beats a clever speaker setup in a small space, and the [audio and headset setup guide](/guides/audio-headset-setup) covers choosing and configuring them. Just remember the room still exists: someone calling your name through a closed door and sealed headphones is a jump scare of its own."] },
      { heading: "Cables, light and the chair you actually own", body: [
        "Cables across a small floor are a trip hazard and a controller-yanking machine. Route them along walls, keep the charging cable reachable from your seat, and don't run power leads under rugs where heat builds up unseen. Ten minutes with a few cable ties beats one yanked console.",
        "Light matters too. A window reflected in the screen washes out dark scenes, and playing in total darkness strains eyes over a long evening. A soft light behind or beside the TV is the cheap sweet spot. Finally, sit in the chair properly before blaming settings: feet supported, screen roughly at eye level. Our [Monitor Height Calculator](/tools/monitor-height-calculator) gives the target numbers for a desk, and the same logic applies to a TV stand."] },
      { heading: "A Saturday-afternoon room audit", body: [
        "Try this before buying anything. Sit where you normally play and check four things in order: can you read edge-of-screen text without leaning forward, does the console have clear air around it, can you reach the charging cable without standing, and is any window reflected in the dark parts of the picture? Write down the worst offender only. Small rooms reward fixing one bottleneck at a time, not rearranging the whole place at midnight on impulse.",
        "For example, if text is the problem, moving the seat back half a metre may beat a new screen; if reflections win, a lamp or curtain change comes first. Retest with the same scene after each change so you know what actually helped before you spend a penny. Our [room lighting and glare guide](/guides/room-lighting-and-screen-glare-guide) covers the light side in detail, and it pairs naturally with the distance and heat checks above."] },
    ],
    tips: ["Measure your real seating distance before buying anything.", "Console needs clear air on all sides — never a closed cabinet.", "Night audio settings and subtitles solve most volume fights.", "Route cables along walls, never under rugs.", "A soft light near the TV beats total darkness for long sessions."],
    faqs: [
      { q: "Is my TV too big for my room?", a: "Check distance before size. If you can sit within the comfortable range for your screen — the Viewing Distance Calculator shows it — the TV is fine. Head-turning to follow action is the sign you're too close." },
      { q: "Why does my console fan get loud in a small room?", a: "Warm air builds up, especially with the door shut, and the fan works harder to move it. Clear space around the console and some fresh air in the room usually quieten things down." },
      { q: "Headphones or TV speakers in a small room?", a: "Headphones late at night or with thin walls; speakers when others are watching with you. A night/dynamic-range audio setting, where offered, makes speakers far more neighbour-friendly." },
    ],
    related: ["monitor-vs-tv-for-console-gaming", "console-ventilation-and-dust-guide", "audio-headset-setup", "tv-stand-wall-mount-safety-guide", "desk-cable-management-guide"],
  },
  {
    slug: "launch-week-time-off-planning",
    title: "GTA 6 Launch Week Time Off Planning",
    description: "Booking leave for launch week? Release is 19 November 2026, but day one is rarely the best day to spend it. Plan days off around how launches really go.",
    category: "Beginner", published: "16 December 2026", updated: "18 December 2026", readingTime: 5, featured: false,
    sections: [
      { heading: "The date, and the trap built into it", body: [
        "GTA 6 is scheduled to release on 19 November 2026 for PS5 and Xbox Series X|S. That's the confirmed picture, and it's tempting to book that exact day off and imagine a perfect first session. Sometimes it works out. Often, day one means a huge download, a queue of updates, tired servers for anything online, and you refreshing a progress bar on your precious day off.",
        "None of that is a reason to skip launch week. It's a reason to place your leave where it pays. A day or two after release, the download is done, the first patch has landed, and you sit down to actually play. Our [pre-order or wait guide](/guides/pre-order-or-wait-guide) covers the buying side of the same decision."] },
      { heading: "Spread the days instead of spending them all at once", body: [
        "If you have, say, three days to spend, consider splitting them: one near launch to get set up and start, then the rest a little later when you know how the game fits your life. Back-to-back marathon days sound glorious and often end with sore eyes, a headache, and half the leave spent recovering on the sofa you were already sitting on.",
        "Our [first-week play plan](/guides/first-week-play-plan) is built around exactly this rhythm, and the [Session Planner](/tools/session-planner) helps you turn days off into sessions with breaks in them. Leave is for enjoying the game, not for proving stamina to nobody. Future-you, back at work, will be glad one of those days was just rest."] },
      { heading: "Do the boring jobs before the leave starts", body: [
        "Everything that can be done early should be. Clear storage space, check the controller charges properly, sort the TV settings, and decide where the console will live for the week. If pre-loading is offered by your store, use it — the download then happens on a work night, not your holiday. Our [storage and download guide](/guides/storage-download-management) covers the space side.",
        "Also settle the household politics in advance. Who gets the TV, when, and what happens when someone else wants to watch something. A five-minute conversation before launch week prevents the kind of negotiation nobody enjoys mid-mission. If you share the screen, our [shared TV profiles and saves guide](/guides/shared-tv-profiles-and-saves) is worth a read first."] },
      { heading: "Protect the plan from spoilers and hype", body: [
        "Launch week is spoiler season. If your leave starts a few days after release, mute the obvious words and names on social apps before the game is even out — our [spoiler-free playing guide](/guides/spoiler-free-playing) has the checklist. Ten minutes of muting protects the whole week.",
        "Finally, keep one foot in reality: dates can move, and leave booked around a release is leave booked around a promise. Where your employer allows it, flexible or movable days are worth more than a fixed bet. If the date holds, great. If it slips, you'd rather have a relaxing week than a grudge. The game will still be there, and so will Leonida."] },
      { heading: "A sample week that doesn't burn you out", body: [
        "Imagine you have three days to spend. Use the first for setup, downloads and a relaxed first session rather than a dawn start. Play properly on the second, with a real lunch break and a stopping time you choose before you sit down. Keep the third loose: either a longer session if you're hooked, or errands, fresh air and an early night if the first two days took more out of you than you expected.",
        "That shape protects you twice over. If launch day brings queues or a giant patch, you haven't spent your best leave watching a progress bar. If everything runs smoothly, you still get a proper run at the game without returning to work hollow-eyed. Our [first-week play plan](/guides/first-week-play-plan) turns the same idea into daily sessions, so match your leave to that rhythm instead of treating every free hour as playable time."] },
    ],
    tips: ["19 November 2026 is the date — but day one is download day.", "A day or two after launch usually plays better than day one.", "Split leave instead of marathoning; keep a day for rest.", "Pre-load, clear storage and sort settings before leave starts.", "Mute spoiler words before release, not after."],
    faqs: [
      { q: "When does GTA 6 release?", a: "19 November 2026, for PS5 and Xbox Series X|S, based on the confirmed information available when this guide was updated. There is no official PC date. Dates can change, so keep leave flexible if you can." },
      { q: "Is booking launch day itself a mistake?", a: "Not always, but it's the riskiest day: big downloads, first updates and busy services. Many players get more from starting a day or two later with everything already installed." },
      { q: "How many days off is sensible?", a: "Whatever you can take without stress. Two or three well-placed days with breaks beat a solid week of marathons for most people — and keep some leave for later in the year." },
    ],
    related: ["first-week-play-plan", "pre-order-or-wait-guide", "spoiler-free-playing"],
    sources: [{ label: "Rockstar Games (official)", url: "https://www.rockstargames.com/" }, { label: "PlayStation (official store)", url: "https://www.playstation.com/" }, { label: "Xbox (official store)", url: "https://www.xbox.com/" }],
  },
];
