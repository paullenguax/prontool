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

## Audio paths in Firebase Storage

```
phoneme-audio/{lang}-{type}-{ipa}-{voice}.mp3
```

Storage rules must allow **public read** on `phoneme-audio/*` — the app fetches audio without auth.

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

All language definitions live in `src/languages.js`. Vowel sections use `category: "vowel"` (rendered in the left column) and `category: "diphthong"` (right column). Consonant/tone sections flow full-width below the vowel area.

Sections use a `rows` 2D grid (with `null` for empty cells to produce triangular or asymmetric shapes). A flat `list` is also supported but only for sections that render as a single row.

Cell colour coding is driven by:
- `section.subtype` — uniform colour for the whole section (e.g. `"sonorant"`, `"unvoiced"`)
- `section.rowSubtypes` array — per-row colour on multi-row consonant grids (e.g. `["unvoiced","voiced","sonorant"]`)

| Subtype | Colour | Typical use |
|---|---|---|
| oral | sky-100 | Monophthongs |
| nasal | sky-400 | Nasal vowels |
| diphthong | indigo-100 | Diphthongs |
| unvoiced | emerald-50 | Voiceless consonants |
| voiced | emerald-200 | Voiced consonants |
| sonorant | emerald-400 | Nasals, liquids, approximants |
| tone | amber-100 | Tones (Mandarin) |
| aspirated | yellow-100 | Aspirated stops (Korean) |
| unaspirated | emerald-50 | Fortis/tense stops (Korean) |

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

- Layout redesigned: flag + title in a top header, legend + copyright in a horizontal footer; sidebar removed — sections now use full width
- Mandarin layout: Initials + Tones in left column, Finals in right column (balanced two-column layout via per-section `column` override)
- Aspirated consonant colour changed from yellow to teal-green (#6ee7b7) for visual consistency with the consonant scale
- Keyboard word-play now triggers the red highlight (was click-only before)
- Section label and legend text darkened for legibility; copyright text lightened to readable #9ca3af
- Mandarin: Initials colour coding unified (Voiceless / Aspirated / Voiceless / Sonorant)
- Australian English: GOAT diphthong corrected to `əʊ` (was `oʊ`, the GenAm form)
- Spanish: `ou̯` removed (Catalan loanword, not standard Castilian); `ia` rising diphthong added (piano)

## Last updated

2026-07-04 (layout redesign)
