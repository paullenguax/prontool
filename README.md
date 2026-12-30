# GPronTool — Pronunciation Tool

Interactive phonemic charts for multiple languages. Part of the Lenguax product suite.

**Live:** `lenguax.com/pronunciation/`

## What it does

Displays Underhill-style phonemic charts for different languages. Each chart cell is clickable to play a recorded audio example. Charts are embeddable as iframes (e.g. in Canvas LMS or the Accent Course app). A `/compare` route shows two languages side by side.

Language visibility is controlled by an admin toggle in RaterSystemNew — languages not marked active are hidden from the public app.

## Tech stack

- React 19 + Vite (no TypeScript)
- Firebase Storage (`ratersystem` project) — audio files
- Firestore (`ratersystem` project) — language status config
- React Router v7, Tailwind CSS v3
- Deployed to SiteGround via GitHub Actions FTP on push to `main`

## Routes

| Route | Description |
|---|---|
| `/` | Language selection grid |
| `/:lang` | Chart for a specific language (iframe-embeddable) |
| `/compare` | Side-by-side chart comparison |

## Audio files in Firebase Storage

```
phoneme-audio/{lang}-{phoneme|word}-{id}-{voice}.mp3
e.g. english-phoneme-i_long-male.mp3   english-word-fleece-male.mp3
```

IDs come from `src/audioIds.js`, the single source of truth. Plain letters stay as they are; every other symbol becomes a named token joined by `_` (`iː` → `i_long`, `ɛ` → `opene`, `tʃ` → `t_esh`, `ã` → `a_nas`, `mǎ` → `ma_3`). Word IDs use the romanised part of mixed-script examples (`八 bā (eight)` → `ba_1`). Tones are `phoneme` files.

`npm run build` first runs `generate-phonemes-json.js`, which writes `public/phonemes.json` with each cell's exact `phonemeFile`/`wordFile`. **It fails the build if two symbols or words would get the same filename.** The RaterSystemNew Script Generator reads those names from the live `phonemes.json`; it has no naming logic of its own.

Storage rules must allow **public read** on `phoneme-audio/*`, because the app fetches audio without auth.


## Languages

14 languages are currently defined (visibility controlled by admin toggle):

| Key | Display name |
|---|---|
| `english` | English (British RP) |
| `american_english` | English (American) |
| `australian_english` | English (General Australian) |
| `spanish` | Spanish (Castilian) |
| `french` | French (Standard) |
| `italian` | Italian (Standard) |
| `turkish` | Turkish |
| `russian` | Russian |
| `portuguese` | Portuguese (Brazilian) |
| `mandarin` | Mandarin Chinese |
| `japanese` | Japanese (Tokyo) |
| `arabic` | Arabic (MSA) |
| `hindi` | Hindi |
| `korean` | Korean (Seoul) |

## Language data and chart layout

All language definitions live in `src/languages.js`. Charts are styled after the original Lenguax Storyline charts: flat muted cells with a keyword strip, vertical section-label bars, and a side panel with flag, "Interactive Phonemic Chart" title, language name and legend.

**Shared grid.** Every section is placed on one cell grid so blocks interlock (e.g. consonants run full-width under monophthongs + diphthongs). Placement:
- Default: `category: "vowel"` sections stack top-left, `diphthong`/`tone` sections stack top-right (right-aligned to the widest block), everything else runs full-width underneath. `column: "left"|"right"` overrides the category default.
- Explicit: a section may set `"at": [row, col]` (1-based, in cells). A section label hangs into the column just left of its block, so leave that column empty (Portuguese uses this).

**Layout principle (every language).** One rule set, so each chart's arrangement can be justified:
1. **Vowels: at most 3 rows, one per tongue height.** Close (incl. near-close) / mid (close-mid, mid, open-mid) / open (incl. near-open).
2. **Left → right = front → back** of the mouth.
3. **Pairs sit side by side, the closer/longer/tenser one on the outside**: `iː ɪ | ʊ uː`, `e ɛ | ɔ o`. (This is the Underhill layout used for all English variants.)
4. **Diphthongs are grouped by where they glide to** (one column or row per target: →ə, →ɪ, →ʊ, or →j, →w), ordered by starting height within the group.
5. **Variants of one language keep each keyword in the same cell** (RP, General American and Australian all have *fleece* top-left, *lot* bottom-right).
6. **Consonants: one row per series, columns run lips → throat.** Normally voiceless / voiced (each directly under its voiceless partner) / sonorants (nasals, then liquids, then glides). Languages with more series get one row each: Hindi voiceless / aspirated / voiced / breathy / nasal (the Devanagari varga grid); Korean lenis / aspirated / tense; Mandarin unaspirated / aspirated.
7. **Partners that differ by a secondary feature sit side by side**: Russian plain/soft (`p pʲ`), Arabic plain/emphatic (`t tˤ`).
8. **If one consonant block would be too wide, split by manner** (stops / fricatives / …), each block keeping the same rows. Small special groups (geminates, Japanese moraic ん) get their own one-row block.
9. **Colour = voicing** (light voiceless, darker voiced). Only where nothing is voiced does colour show the other contrast: aspiration (Mandarin), lenis/aspirated/tense (Korean).

**About this chart (ⓘ).** Each chart has an "About this chart" button that explains the decisions behind it, so the "yeah but…" questions are answered up front. Language-specific notes live in `languages.js` as `notes: [{ topic, text }]` (accent/variety, romanisation, symbol choices, what is deliberately not shown); the rules shared by all charts are in `src/components/ChartInfo.jsx`. **When you change a language's symbols or layout, update its notes too.** Add `?info` to a chart URL to open the notes directly.

**Sound frames (schwa etc.).** `src/schwa.js` decides what is said around each sound when it's recorded, and the chart flashes it when the sound plays. Rules, first match wins: a `"frame": [before, after]` on the cell, then on its section; `"needsSchwa": true/false` on the cell; nothing for vowels, diphthongs and tones; nothing for sibilants (s z ʃ ʒ ɕ ʑ ʂ ʐ in any form); schwa *before* ŋ ("uh-ng"); schwa *after* every other consonant ("p-uh"). Geminate sections carry `"frame": ["a", "a"]` (a-pp-a); the Japanese moraic ん cells carry their own frames (a-n-pa, a-n-ta, a-n-ga, a-n). A cell with its own frame is a separate recording from the plain sound, so its filename gets the frame added (`m_in_a_pa`); the build fails if one filename would need two different recordings. `phonemes.json` carries each cell's `frame`, and the admin's voice-actor script spells it out ("say it as: a-pp-a").

**Voice-actor script.** By default the script asks for the cell's highlighted letters. Where those would mislead the actor, set `"say"` (printed instead: Russian сь vs с, Hindi प्, reduced ə) and/or `"actorNote"` (printed as a note). Neither is shown on the chart.

**Romanisation** (examples are `"<native script> <romanisation>"`, and `highlighted` marks letters in the romanisation): Mandarin Hanyu Pinyin, Japanese Hepburn (macrons; long i as ii), Korean Revised Romanization, Russian BGN/PCGN, Arabic ALA-LC, Hindi ISO 15919.

**Symbol conventions:** outside English, diphthongs use j/w (and ɥ) for the glide: `aj ja aw wa`. English variants keep the dictionary conventions for their variety (RP: Cambridge/Oxford, e and r; GA: ɛ ɝ ɚ ɹ; Australian: Cox & Palethorpe ʉː ɐː ɑe æɔ əʉ).

Sections use a `rows` 2D grid (`null` = empty cell). A flat `list` renders as a single row.

**Colours** (sampled from the Storyline charts), driven by `section.subtype` or per-row `section.rowSubtypes`:

| Subtype | Colour | Notes |
|---|---|---|
| oral | #cbd9e5 | |
| nasal, diphthong | #b3c8d9 | set `subtype: "oral"` on a diphthong section to keep it light (Portuguese) |
| unvoiced, aspirated | #cce5cb | |
| voiced, sonorant, unaspirated, lenis | #b5d9b3 | sonorant is drawn as voiced |
| tense | #9ccb99 | Korean fortis |
| tone | #f7e4a3 | |

The legend only shows a contrast (nasal/oral, voiced/unvoiced, aspirated/unaspirated) when both sides appear in the chart.

**Keywords.** A trailing gloss in `example` (e.g. `"八 bā (eight)"`) is moved into the hover tooltip; when `highlighted` covers only the romanisation, the character is shown in front (`八 - bā`). Highlighted letters turn red while the word plays.

**Language badges** replace flags (2026-12-29): a brand-blue tile with the BCP 47 tag (EN-GB, ZH, AR…) over the language's own name (中文, العربية…), from `src/languageBadges.js` via `LanguageBadge.jsx`. Flags were dropped because one country's flag can't stand for Mandarin or Arabic, and the same system is used for every language. The region is added only where learners choose between national varieties (English, Spanish, French, Portuguese). On the home page each card also has a top edge in its **language family** colour, with the family named underneath (`family` + `FAMILY_COLOURS` in the same file; Germanic uses the brand blue). Badges themselves stay brand blue everywhere. A new language needs an entry in `languageBadges.js`, with its family. The `flag` emoji in `languages.js` is no longer shown on the public site.

**Fonts:** Noto Sans (cells; chosen because the Open Sans web subsets lack most IPA glyphs) and Oswald (titles), self-hosted via `@fontsource`.

Charts scale down to fit narrow containers (`FitToWidth`): compare page and iframe embeds.

Vowel grids follow IPA trapezoid principles (front→back columns, close→open rows). Diphthongs are grouped by glide target.

When updating language data here, also update the LANGUAGES list in `PronunciationAdminPage.tsx` in RaterSystemNew.

## Local dev

```bash
npm install
npm run dev
```

Needs a `.env.local` file:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

## Deployment

GitHub Actions on push to `main` → FTP to `lenguax.com/public_html/pronunciation/`.

All env vars above must be set as GitHub Actions secrets. Also needs `FTP_HOST`, `FTP_USERNAME`, `FTP_PASSWORD`.

## Admin

Managed from RaterSystemNew at `/admin/pronunciation`:
- **Language Toggles** — enable/disable languages (writes to Firestore `pronunciation_config/status`)
- **Audio Manager** — browse and upload audio to Firebase Storage
- **Script Generator** — CLI instructions for bulk audio upload

## Notes

- SiteGround caches aggressively — hard refresh (Ctrl+Shift+R) after deploys
- Vite base is `/pronunciation/` — all asset paths are relative to that

## Recent changes

- **Actor notes, Russian keywords, direct links (2026-12-14)**: `say` / `actorNote` fields feed the admin's actor script (Russian hard/soft and reduced vowels, Hindi Devanagari prompts, four Portuguese sounds). Russian ɪ is now *река*, j is *йод*. Added `public/.htaccess` so direct links (`/pronunciation/portuguese`, `/compare`) reach the app instead of WordPress.
- **Portuguese + Hindi pre-recording check (2026-12-14)**: Portuguese: added ẽj̃ (*bem*); keywords i *vi*, w *água*, j *praia*; consonants reordered lips → throat like the other charts; nasal highlights include the m/n. Hindi: added f, z and one nasal vowel example (ãː हाँ); keywords इमली, वापस, याद, सीढ़ी; fricatives now voiceless / voiced / sonorant rows. Note: the highlighted letters are also what the admin's voice-actor script tells the actor to say.
- **Schwa rule, voice switch, coming-soon (2026-12-05)**: sound frames (`src/schwa.js`): schwa after consonants, none for sibilants, uh-ng for ŋ, a-pp-a for geminates, a-n-pa etc. for Japanese ん; replaces 136 inconsistent per-cell flags; voice switch only shows when both voices are uploaded; Compare page and home page respect the admin Active / Coming soon toggles; flag images on the home page; Enter/Space match clicks.
- **Inventory audit + ⓘ notes (2026-11-28)**: every language checked against standard descriptions. Fixed wrong keywords (e.g. Mandarin 翁 is ueng, Japanese z/dz were swapped, Hindi पानी has dental n) and added missing sounds (Mandarin uo/ueng, Korean j-diphthongs, Italian ʃ, Russian ɐ, GA ɚ/ɑɚ, Portuguese ɔj/uj/ũj̃, Spanish jo/wa, Hindi ɽʱ). Korean uses the 7-vowel Seoul system; Australian uses Cox & Palethorpe; Hindi uses tʃ/dʒ and ɪ/ʊ; Mandarin finals shown as the 四呼 table; standard romanisation everywhere; one j/w glide notation. Added the "About this chart" notes panel.
- **Principled layouts for all languages (2026-11-28)**: Spanish, French, Italian, Turkish, Russian, Japanese, Arabic, Hindi and Korean rebuilt under the layout principle (no phonemes added or removed). Mandarin initials reordered by place; Mandarin finals still awaiting a decision. Long keywords shrink or wrap to two lines instead of being cut off. Old S3 workflow scripts deleted. GA *nurse* is now `ɝ`.
- **Vowel layout + audio naming (2026-11-28)**: all English variants use the Underhill layout (3 rows); RP *dress* is now `e` (GA keeps `ɛ`, Australian already `e`); Portuguese oral vowels collapsed to 3 rows; layout principle documented above. New collision-free audio naming (`src/audioIds.js`) replaces `ipaMap.js`, which had clashes (e/ɛ, o/ɔ) and disagreed with the admin; filenames are now written into `phonemes.json`. Turkish examples cleaned of `[translate:…]` wrappers.
- **Storyline restyle (2026-11-28)**: charts redrawn to match the original Storyline charts (shared interlocking grid, Storyline colours, label bars, flag/title side panel, SVG flags, Open Sans + Oswald). Content (phonemes, keywords) unchanged. Piloted on English (British RP), Mandarin and Brazilian Portuguese; the other 11 languages use the auto layout and still need a layout review.
- The July 2026 redesign (header/footer layout) is preserved on branch `july-redesign-snapshot`.

## Last updated

2026-12-30 (horizontal Lenguax wordmark, `src/assets/lenguax-wordmark.png`, replaces the tall logo at 180 px)

2026-12-30 (Lenguax brand guidelines: home page in Montserrat + Source Sans 3 (`.brand-page`), charts keep their Storyline fonts; logo at full strength and 100 px on the home page and below standalone charts, footer hidden when embedded in an iframe)

2026-12-29 (language badges replace flags; family colours on home page cards)
