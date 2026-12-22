# Dashnut website

## Goal

The public home of the game Dashnut (`D:\repos\dash`) for its store listings. Both stores need a public privacy policy URL, Apple also needs a support URL, and a German publisher needs an imprint (§ 5 DDG). Beyond that the site should sell the game the way a store page does: what it is, how it looks, how it plays. Simple, fast, static.

Audience: players arriving from a store listing or a link, and store reviewers checking the policy and support pages.

## Pages

| Path                          | Content                                                                                         | Store field                                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `/`                           | One run: hero, playable sprint, five moves, five worlds with gameplay, medals and facts, finale | Marketing URL (Apple), website (Google Play) |
| `/support`                    | Contact email and FAQ (controls, ghost, unlocks, saves, reset, language, offline, privacy)      | Support URL                                  |
| `/contact`                    | Contact form (Turnstile, mailed via Cloudflare Email Sending), second channel next to email     | –                                            |
| `/privacy`                    | Privacy policy for the app and the website, EN and DE; `noindex`, not in the sitemap            | Privacy policy URL                           |
| `/impressum`                  | Imprint, German in every locale, one canonical URL; `noindex`, not in the sitemap               | –                                            |
| `/robots.txt`, `/sitemap.xml` | Prerendered per build mode; staging disallows crawling                                          | –                                            |

Every page exists at `/…` (English, base locale) and `/de/…` (German). Adding a locale: add it to `project.inlang/settings.json`, generate `messages/<locale>.json` (translation prompt), and add a privacy text file if the policy should be translated (otherwise the English text shows).

## Brand

Taken from the game, so the site feels like the title screen: the mill at golden hour. Dark warm wood (`bark`, `walnut`, `plank`), gold and amber light (`gold`, `amber`, `ember`), cream text. Headings in **Lilita One**, body in **Nunito** (both from the game, OFL). Assets reused from the game repo: the app icon, the world and course paintings, the squirrel and ghost sprites, the Mill's props, the acorn and the medals (`node scripts/game-art.mjs`, `scripts/run-cycle.mjs`).

The landing paintings (hero, finale, the big Dashnut and ghost, leaves) were generated with GPT Astra for this site. Originals, prompts and references: `docs/art/landing/` (`PROVENANCE.md`). `node scripts/landing-art.mjs` encodes them into `src/lib/assets/landing/` and builds the link preview `static/og.jpg` from the same layers.

All art is generated (see `art/PROVENANCE.md` in the game repo): never call it hand painted.

## Homepage

The page is a run, from the first glide to the sunset. Sections in order, one component each (`src/lib/components/`):

1. **`Hero`**: Dashnut chases the golden ghost through the wordmark. Layers: painting, wordmark, flyers, leaves, foliage, words. They move with the scroll position (CSS scroll timelines) and slightly with the mouse. Portrait windows get their own painting (`ArtPicture`).
2. **`SprintSection`**: a playable sprint of about 17 seconds on a canvas, then the five moves. `src/lib/sprint/sim.ts` is a fixed step simulation (120 Hz) with the game's speeds and move timings; `view.ts` draws it and runs the demo, the race and the recorded ghost. Time slows down at an obstacle until its move has worked once. In place on desktop, a full screen `<dialog>` on phones. The sprint is made for this site and is not a course of the game; its text says so.
3. **`WorldChapter`** × 5 (data in `src/lib/worlds.ts`): the world's painting edge to edge, a gameplay loop in a phone, its eight courses with the two unlock rules.
4. **`MedalShelf`**: medals, unlocks, quick retry, what is free.
5. **`Finale`**: squirrel and ghost at sunset with the store badges, sinking into the footer.

`RaceRail` under the navbar shows the scroll position as a race. The other pages open with a strip of the hero's sky (`PageBanner`).

Rules for motion: everything that loops stops with `MotionToggle` (one shared state, `src/lib/motion.svelte.ts`) and does not start under `prefers-reduced-motion`; the sprint stays playable there, without the demo run. Videos load only when they come into view, the renderer shortly before.

## Voice and copy rules

All visitor facing text is generated with `gpt-6.1-sol` (see [AGENTS.md](../AGENTS.md)). Prompts should ask for:

- **English** as the base language and a natural **German** adaptation (du form). German uses the game's own terms: „Strecke“ (course), „Einstellungen“, „Lokale Rekorde löschen“ (the Settings entry; its confirmation button is „Rekorde löschen“).
- Playful, warm and confident, short and concrete like a good store listing. No marketing clichés, no emoji, at most a couple of exclamation marks.
- Natural phrasing **without hyphens or dashes** as punctuation.
- **No invented facts.** Only what [copy/FACTS.md](copy/FACTS.md) states. In particular: no release dates, no prices (Google Play shows them), "no ads" only for the current version (1.0.0 has no ads), no download numbers, no game languages beyond the twelve in the fact sheet (the site itself is EN/DE). No absolute privacy claims ("collects no personal data", "stays only on the device").
- Proper nouns stay unchanged in every language: Dashnut, The Mill, The Kitewoods, Frostwell Ruins, Bloomworks, Sunbanner Citadel, Find your feet, Prism.

Copy files: `docs/copy/site-*` (UI strings → `messages/`), `impressum-*`, `privacy-en-*`, `privacy-de-*` (→ `src/content/legal/`).

The privacy prompts revise the published text instead of writing a new one: they embed the last outputs (`{{PRIVACY_EN}}`, `{{PRIVACY_DE}}`) and list the passages to change under "Revision". For a new change, update the facts, replace that list, run `pnpm copy privacy-en md` and then `pnpm copy privacy-de md`, diff each output against `src/content/legal/` for dropped or changed clauses, then copy the outputs there.

## Gameplay clips

`src/lib/assets/clips/`: one silent 5.5 second loop per world (AV1, H.264 and a poster). The game's movie capture records 1920×1080 frames at 60 fps with the gold ghost and without HUD; script, plan and frames live in the game repo's git-ignored `artifacts/web-shots/` (`capture_web_clips.gd`, `plan-clips.json`, started from PowerShell):

```powershell
.\run-clips.ps1 -Log clips.log -GameArgs @('--mode=clips','--width=1920','--plan=res://artifacts/web-shots/plan-clips.json','--output=res://artifacts/web-shots/clips')
```

`node scripts/clips.mjs [world …]` crops, fades and encodes them.

## Screenshots

The site shows no still screenshots. The raw captures stay available for the store listings.

Captured from the real game with Godot 4.7.2 at 2560×1440 (content scale 1280×720, so the art renders at 2×), English UI, gold ghost visible, no debug overlays. The capture script lives in the game repo's git-ignored `artifacts/web-shots/` folder (`capture_web_shots.gd`, run via `run.ps1`, which uses a throwaway profile). The raw PNGs (~100 MB) are git-ignored here too; only `docs/screens/raw/shots.json` is committed, which says what each frame shows and how it was made.

## Open items (owner)

- **Domain**: `dashnut.app` (production) and `staging.dashnut.app`, set in `vite.config.ts` (`origins`) and `cloudflare.config.ts` (`targets`).
- **Store URLs**: `src/lib/site.ts` → `STORE_URLS`; then replace the generic badges with the official Google Play / App Store badge artwork.
- **Contact form**: built at `/contact` (second contact channel next to email, no phone on the site). Secret `TURNSTILE_SECRET_KEY` in `.env.staging` / `.env.production` (site key in `src/lib/contact/turnstile.ts`). The imprint and both privacy policies cover the form. Decision, completed checklist and disclosure sources: [LEGAL-CONTACT.md](LEGAL-CONTACT.md).
- **USt-IdNr.**: replace „beantragt“ in the imprint once it is assigned (regenerate with the impressum prompt).
