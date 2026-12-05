// Audio file naming — the single source of truth.
//
// Firebase Storage path:  phoneme-audio/{lang}-{type}-{id}-{voice}.mp3
//   type = "phoneme" (sound in isolation, incl. tones) or "word" (example word)
//
// The app uses these functions to request audio, and generate-phonemes-json.js
// writes the resulting filenames into public/phonemes.json so the RaterSystemNew
// admin (Script Generator) lists exactly the names the app will ask for.
//
// IDs are lowercase ASCII. Plain letters stay as they are; every other symbol
// becomes a named token, separated by "_":  iː → i_long,  ɛ → opene,  tʃ → t_esh,
// ã → a_nas,  mǎ → ma_3.  Unknown characters fall back to their code point
// (u0283) so nothing is ever silently dropped. generate-phonemes-json.js fails
// if two different symbols or words would get the same filename.

const TOKENS = {
  // letters
  'æ': 'ash', 'ð': 'eth', 'ø': 'oslash', 'ħ': 'hbar', 'ŋ': 'eng', 'œ': 'oelig',
  'ɐ': 'turna', 'ɑ': 'alpha', 'ɒ': 'turnalpha', 'ɔ': 'openo', 'ɕ': 'ccurl',
  'ɖ': 'dretro', 'ə': 'schwa', 'ɚ': 'rschwa', 'ɝ': 'rrevopene', 'ɛ': 'opene',
  'ɜ': 'revopene', 'ɟ': 'barj', 'ɡ': 'g', 'ɣ': 'gamma', 'ɤ': 'ramshorn',
  'ɥ': 'turnh', 'ɦ': 'hhook', 'ɨ': 'bari', 'ɪ': 'capi', 'ɫ': 'darkl',
  'ɯ': 'turnm', 'ɲ': 'nhook', 'ɳ': 'nretro', 'ɴ': 'capn', 'ɸ': 'phi',
  'ɹ': 'turnr', 'ɻ': 'turnrhook', 'ɽ': 'rretro', 'ɾ': 'tap', 'ʁ': 'capinvr',
  'ʂ': 'sretro', 'ʃ': 'esh', 'ʈ': 'tretro', 'ʉ': 'baru', 'ʊ': 'upsilon',
  'ʋ': 'vhook', 'ʌ': 'wedge', 'ʎ': 'turny', 'ʏ': 'capy', 'ʐ': 'zretro',
  'ʑ': 'zcurl', 'ʒ': 'ezh', 'ʔ': 'glottal', 'ʕ': 'pharyn', 'ʝ': 'jcross',
  'χ': 'chi', 'θ': 'theta', 'β': 'beta', 'ç': 'ccedil', 'ı': 'dotlessi',
  // modifiers
  'ʰ': 'asp', 'ʱ': 'breathy', 'ʲ': 'pal', 'ʷ': 'lab', 'ˤ': 'phar',
  'ː': 'long', 'ˑ': 'halflong',
  // combining marks (applied after NFD decomposition)
  '̃': 'nas',    // ̃  nasal
  '̍': 'syl',    // ̍  syllabic (above)
  '̩': 'syl',    // ̩  syllabic (below)
  '̪': 'dent',   // ̪  dental
  '̯': 'nonsyl', // ̯  non-syllabic
  '͈': 'tense',  // ͈  tense / fortis
  '̄': '1',      // ̄  pinyin tone 1
  '́': '2',      // ́  tone 2 / acute
  '̌': '3',      // ̌  tone 3
  '̀': '4',      // ̀  tone 4 / grave
  '̈': 'uml',    // ̈  umlaut / diaeresis
  '̂': 'circ',   // ̂  circumflex
  '̧': 'ced',    // ̧  cedilla
}

// Precomposed letters we keep whole rather than decomposing (ç has its own token).
const KEEP_WHOLE = new Set(['ç'])

function segments(str) {
  const out = []
  let ascii = ''
  const flush = () => { if (ascii) { out.push(ascii); ascii = '' } }
  for (const ch of [...str].flatMap(c => KEEP_WHOLE.has(c) ? [c] : [...c.normalize('NFD')])) {
    if (/[a-z0-9]/.test(ch)) { ascii += ch; continue }
    flush()
    if (/\s/.test(ch)) continue
    out.push(TOKENS[ch] ?? 'u' + ch.codePointAt(0).toString(16).padStart(4, '0'))
  }
  flush()
  return out
}

/** "iː" → "i_long", "ɛ" → "opene", "tʃ" → "t_esh", "mǎ" → "ma_3" */
export function phonemeId(ipa) {
  return segments((ipa || '').trim().toLowerCase()).join('_')
}

// Word IDs use only the romanised part of a mixed-script example
// ("八 bā (eight)" → "ba_1", "바다 pada" → "pada") and keep accents as tokens,
// because dropping them causes clashes (Portuguese lá / lã, Korean pada / p͈ada).
export function wordText(example) {
  // strip a trailing gloss "(eight)"
  const shown = (example || '').replace(/\s*\([^)]*\)\s*$/, '').trim()
  const parts = shown.split(/\s+/).filter(Boolean)
  const latin = parts.filter(p => /\p{Script=Latin}/u.test(p))
  return (latin.length && latin.length < parts.length ? latin : parts).join(' ')
}

export function wordId(example) {
  return wordText(example)
    .toLowerCase()
    .split(/[\s-]+/)
    .map(w => segments(w.replace(/[^\p{L}\p{M}\p{N}]/gu, '')).join('_'))
    .filter(Boolean)
    .join('_')
}

export function audioPath(lang, type, id, voice) {
  return `phoneme-audio/${lang}-${type}-${id}-${voice}.mp3`
}

/** A sound recorded in its own frame (e.g. Japanese ん as a-n-pa) gets the
 *  frame in its filename, so it can't collide with the plain sound:
 *  ("m", "a_pa") → "m_in_a_pa". */
export function phonemeAudioId(ipa, variant = '') {
  return phonemeId(ipa) + (variant ? `_in_${variant}` : '')
}

export function phonemeFile(lang, ipa, voice) {
  return `${lang}-phoneme-${phonemeId(ipa)}-${voice}.mp3`
}

export function wordFile(lang, example, voice) {
  const id = wordId(example)
  return id ? `${lang}-word-${id}-${voice}.mp3` : ''
}
