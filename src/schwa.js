// How each sound is recorded and shown: the "frame" around it.
//
// A frame is the sound said before and/or after the target sound, e.g. the
// "uh" (ə) after most consonants: p → "p-uh". The chart flashes the frame when
// a sound is played, and the voice-actor script (via phonemes.json) tells the
// actor to say it, so the two always agree.
//
// Rules, first match wins:
//   1. "frame": [before, after] on the cell, then on its section (geminates,
//      Japanese moraic ん) — set in languages.js
//   2. "needsSchwa": true / false on the cell — schwa after, or nothing
//   3. vowels, diphthongs and tones — nothing
//   4. sibilants (s z ʃ ʒ ɕ ʑ ʂ ʐ, in any long/soft/tense form) — nothing:
//      they can be held on their own
//   5. ŋ — schwa before ("uh-ng"): it never starts a word in most languages
//   6. every other consonant — schwa after ("p-uh")
//
// To change the rules, edit this file and push GPronTool (it deploys).

import { phonemeId } from './audioIds.js'

export const SCHWA = 'ə'

const SIBILANTS = new Set(['s', 'z', 'ʃ', 'ʒ', 'ɕ', 'ʑ', 'ʂ', 'ʐ'])
// length, palatalisation, aspiration, pharyngealisation, tense, dental marks
const MODIFIERS = /ː|ʲ|ʰ|ʱ|ˤ|͈|̪/g

const base = ipa => (ipa || '').replace(MODIFIERS, '')

export function isSibilant(ipa) {
  return SIBILANTS.has(base(ipa))
}

/** A frame set on the cell itself makes it a separate recording from the plain
 *  sound (Japanese ん m = a-n-pa, not the m in mame), so it gets its own
 *  filename: returns e.g. "a_pa", or '' for the usual rules. */
export function frameVariant(cell) {
  return Array.isArray(cell.frame) ? cell.frame.filter(Boolean).map(phonemeId).join('_') : ''
}

/** Returns { before, after } — the sounds said around this one ('' = none). */
export function soundFrame(cell, section) {
  const frame = cell.frame ?? section.frame
  if (Array.isArray(frame)) return { before: frame[0] || '', after: frame[1] || '' }
  if (typeof cell.needsSchwa === 'boolean') return { before: '', after: cell.needsSchwa ? SCHWA : '' }
  if (section.category !== 'consonant') return { before: '', after: '' }
  if (isSibilant(cell.ipa)) return { before: '', after: '' }
  if (base(cell.ipa) === 'ŋ') return { before: SCHWA, after: '' }
  return { before: '', after: SCHWA }
}
