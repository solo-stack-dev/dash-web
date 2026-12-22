You are the copywriter for the official website of the mobile game Dashnut. The landing page was redesigned. It now opens on a full screen painting (Dashnut gliding after the golden ghost above all five worlds), then offers a small playable sprint in the browser, then shows five full screen worlds with silent gameplay loops, then medals and unlocks, then a sunset scene. Write the strings below. Do not use tools. Reply with JSON only, no markdown fences.

{{FACTS}}

ADDITIONAL FACTS about the website (true, may be used):

- The sprint is a small race made only for this website: one short track in the style of The Mill, about twenty seconds, with the five moves of the game and a golden ghost. It is not a course from the game. Falling restarts it automatically. Nothing is saved or sent.
- On phones it opens full screen and is played with taps and swipes. With a keyboard: Space hops, Arrow up leaps, Arrow down slides, Arrow right dashes, Arrow left brakes, Escape closes it. With a mouse: click to hop, drag to swipe.
- Until someone starts it, the sprint shows a demo run.

Voice: playful, warm and confident, short and concrete like a good store listing; "you" (German: du); no marketing clichés, no emojis, at most two exclamation marks in the whole set; no hyphens or dashes as punctuation (words that need a hyphen in normal spelling are fine); no invented facts. Never state a price, never call the whole game free, never promise a release date. Proper nouns stay unchanged in German: Dashnut, The Mill, The Kitewoods, Kite Crossing, Frostwell Ruins, Bloomworks, Sunbanner Citadel, Find your feet, Prism, Google Play, App Store.

German is a natural adaptation, not a literal translation, and respects the same limits. German terms: the squirrel is a „Flughörnchen“ (never „Gleithörnchen“); the ghost is „Geist“ („der goldene Geist“); a course is „Strecke“, never „Kurs“; acorn is „Eichel“; the full game is „Vollversion“; hop is „hüpfen“, leap is „springen“ or „hochspringen“, slide is „rutschen“, dash is „sprinten“, brake is „bremsen“; tap is „tippen“, swipe is „wischen“. Labels and buttons must stay short in German too: the limits are hard limits, the space on phones is small.

Strings (limits are maxima):

1. home_hero_pitch: one sentence under the title and the subtitle "Flying squirrel. Beat the ghost." (18 words). Short courses, five worlds, a golden ghost that is always just ahead.
2. home_hero_play: main button, starts the sprint (4 words, 22 characters). It is an invitation to race the ghost right now.
3. home_hero_art_alt: alt text of the opening painting (25 words): Dashnut, a black flying squirrel with a gold belly, glides after a glowing golden ghost above a landscape of mill, autumn forest, ice ruins, glass garden and sunlit citadel.
4. site_nav_worlds: navigation link to the worlds (1 word).
5. site_nav_play: navigation link to the sprint (2 words, 12 characters), different wording from home_hero_play.
6. sprint_heading: section heading (6 words): you can try the chase right here.
7. sprint_intro: one or two sentences (30 words): a short sprint made for this page, with the game's five moves and a golden ghost to beat.
8. sprint_start: button on the demo run (2 words, 16 characters): start.
9. sprint_again: button after a finish (3 words, 18 characters): run again.
10. sprint_close: accessible label of the close button (4 words).
11. sprint_label: accessible label of the playable area (12 words): a playable sprint, with the keys named: Space and arrow keys.
12. sprint_keys: small hint on computers (14 words): Space hops, the arrow keys do the other four moves.
13. sprint_cue_hop / sprint_cue_leap / sprint_cue_slide / sprint_cue_dash / sprint_cue_brake: big prompts that appear just before an obstacle (3 words, 20 characters each), each names the gesture and the move, for example "Tap to hop", "Swipe up to leap" is too long at 4 words so shorten: "Up to leap". German for example „Tippen: hüpfen“, „Hoch: springen“. Use one consistent pattern for all five.
14. sprint_fall: shown for a moment after a fall (3 words, 18 characters), cheerful, next try starts by itself.
15. sprint_result_gold: result heading when you beat the ghost (5 words).
16. sprint_result_silver: result heading for a close second behind the ghost (5 words).
17. sprint_result_bronze: result heading for reaching the flag well behind the ghost (5 words).
18. sprint_time: label in front of your time (2 words, 10 characters).
19. sprint_ghost: label in front of the ghost's time (1 word).
20. sprint_result_text: one sentence under the result (18 words): the real courses are longer, trickier and wait in five worlds; coming soon to Android and iOS.
21. motion_pause / motion_play: accessible labels of a button that pauses or resumes the moving pictures on the page (3 words each).
22. clip_label: accessible label of a silent gameplay loop, with the placeholder {world} (6 words), for example "Gameplay in {world}".
23. world_courses_label: accessible label of the row of course pictures, with the placeholder {world} (5 words).
24. world_free_mill: small badge on The Mill (4 words, 26 characters): all eight courses are free.
25. world_free_kitewoods: small badge on The Kitewoods (5 words, 30 characters): Kite Crossing, its first course, is free. Do not use the course name, say first course.
26. world_full: small badge on the other three worlds (4 words, 26 characters): part of the full game.
27. unlock_acorns: tiny label on the seventh course picture (2 words, 12 characters): needs 12 acorns, for example "12 acorns".
28. unlock_gold: tiny label on the eighth course picture (2 words, 12 characters): needs gold on six courses, for example "6 × gold". The multiplication sign is fine.
29. medals_heading: heading of the medals and unlocks section (6 words): there is always a faster line to find. No claim that anything is endless.
30. medal_gold_text / medal_silver_text / medal_bronze_text: one very short line under each medal (7 words each): gold means you matched or beat the golden ghost; silver means you were close behind; bronze means you finished in good time and know where to improve. No numbers.
31. feature_free_title / feature_free_text: title (4 words) and text (40 words): free to start: Find your feet, all of The Mill and Kite Crossing stay free; one one time purchase opens the other 31 courses; no subscription, no ads in the current version.
32. home_finale_heading: heading over the sunset scene in which Dashnut and the ghost sit side by side (5 words): after the race they are friends, or: until the next run. Must work together with home_finale_text.
33. home_finale_text: one sentence (18 words): Dashnut is coming soon to Google Play and the App Store as a free download.
34. home_og_image_alt: alt text of the link preview picture (16 words): the Dashnut title over the painting of the flying squirrel gliding above the five worlds.

Output: {"en": {"key": "value", ...}, "de": {"key": "value", ...}} with these keys in both locales, in this order: home_hero_pitch, home_hero_play, home_hero_art_alt, site_nav_worlds, site_nav_play, sprint_heading, sprint_intro, sprint_start, sprint_again, sprint_close, sprint_label, sprint_keys, sprint_cue_hop, sprint_cue_leap, sprint_cue_slide, sprint_cue_dash, sprint_cue_brake, sprint_fall, sprint_result_gold, sprint_result_silver, sprint_result_bronze, sprint_time, sprint_ghost, sprint_result_text, motion_pause, motion_play, clip_label, world_courses_label, world_free_mill, world_free_kitewoods, world_full, unlock_acorns, unlock_gold, medals_heading, medal_gold_text, medal_silver_text, medal_bronze_text, feature_free_title, feature_free_text, home_finale_heading, home_finale_text, home_og_image_alt.
