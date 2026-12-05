# GPronTool (Pronunciation Tool) — Claude instructions

Interactive Underhill-style phonemic charts. React 19 + Vite (no TypeScript), Firebase Storage + Firestore (`ratersystem` project), Tailwind v3. Deploys to `lenguax.com/pronunciation/` via GitHub Actions FTP on push to `main`.

## Key facts

- Routes: `/` (language grid), `/:lang` (chart, iframe-embeddable), `/compare` (side-by-side)
- Language data: `src/languages.js` — sections have `subtype` (drives colour) and optional `rowSubtypes` or `rows` grid
- Audio: Firebase Storage `phoneme-audio/{lang}-{phoneme|word}-{id}-{voice}.mp3`; IDs only from `src/audioIds.js` (never hand-build names). `npm run build` regenerates `public/phonemes.json` with filenames and fails on clashes. Storage needs public read
- Chart layout follows the **layout principle in README.md** (vowels ≤3 rows by height, front→back, pairs with closer/longer outside, diphthongs grouped by glide target, same keyword = same cell across variants). Justify any new layout against it.
- Each language has `notes` (shown in the chart's "About this chart" ⓘ panel). Any change to a language's symbols, keywords or layout must update its notes; shared rules are in `src/components/ChartInfo.jsx`. Romanisation: Pinyin, Hepburn, Revised Romanization, BGN/PCGN, ALA-LC, ISO 15919. Non-English diphthongs use j/w glides.
- How each sound is recorded (schwa after, uh-ng, a-pp-a, Japanese ん frames) comes from the rules in `src/schwa.js`; per-cell/section `frame` or `needsSchwa` in `languages.js` only for deliberate exceptions. A cell-level frame changes that sound's audio filename.
- Language visibility: Firestore `pronunciation_config/status` doc (admin writes from RaterSystemNew)
- Admin: RaterSystemNew `/admin/pronunciation` (Language Toggles, Audio Manager, Script Generator)
- Vite base is `/pronunciation/`
- Env vars needed: `VITE_FIREBASE_*` (6 vars)

## Important sync

When updating language data in `src/languages.js`, also update the LANGUAGES list in `PronunciationAdminPage.tsx` in RaterSystemNew.

## After every build

After a successful `npm run build` in a session where code changes were made, update `README.md` to reflect any new languages, routes, chart layout changes, Firebase structure changes, or significant feature additions. Update the "Last updated" date at the bottom.
