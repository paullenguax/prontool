# GPronTool (Pronunciation Tool) — Claude instructions

Interactive Underhill-style phonemic charts. React 19 + Vite (no TypeScript), Firebase Storage + Firestore (`ratersystem` project), Tailwind v3. Deploys to `lenguax.com/pronunciation/` via GitHub Actions FTP on push to `main`.

## Key facts

- Routes: `/` (language grid), `/:lang` (chart, iframe-embeddable), `/compare` (side-by-side)
- Language data: `src/languages.js` — sections have `subtype` (drives colour) and optional `rowSubtypes` or `rows` grid
- Audio: Firebase Storage path `phoneme-audio/{lang}-{type}-{ipa}-{voice}.mp3`; must have public read rules
- Language visibility: Firestore `pronunciation_config/status` doc (admin writes from RaterSystemNew)
- Admin: RaterSystemNew `/admin/pronunciation` (Language Toggles, Audio Manager, Script Generator)
- Vite base is `/pronunciation/`
- Env vars needed: `VITE_FIREBASE_*` (6 vars)

## Important sync

When updating language data in `src/languages.js`, also update the LANGUAGES list in `PronunciationAdminPage.tsx` in RaterSystemNew.

## After every build

After a successful `npm run build` in a session where code changes were made, update `README.md` to reflect any new languages, routes, chart layout changes, Firebase structure changes, or significant feature additions. Update the "Last updated" date at the bottom.
