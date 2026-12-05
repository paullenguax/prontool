import { useEffect } from 'react'
import { createPortal } from 'react-dom'

// Decisions that apply to every chart. Language-specific decisions live in
// languages.js as `notes: [{ topic, text }]`.
const GENERAL_NOTES = [
  ['What the chart shows', 'Phonemes: the sounds that change the meaning of a word in this language. Variants of a sound that never change meaning (allophones) are only shown where learners need to produce them, and the notes for each language say so.'],
  ['Vowel layout', 'At most three rows, one per tongue height: close (including near-close), mid, open. Left to right runs from the front of the mouth to the back. Where two vowels share a place (long/short, tense/lax), they sit side by side with the closer or longer one on the outside, as in iː ɪ | ʊ uː.'],
  ['Diphthongs', 'Grouped by the sound they glide to (or from), then ordered as in the vowel chart. Outside English they are written with j and w for the glide (aj, ja, aw, wa), one notation for every language.'],
  ['Consonant layout', 'One row per series (normally voiceless / voiced / nasals and other sonorants), with each voiced sound directly under its voiceless partner. Columns run from the lips to the throat. Languages with extra series (aspiration, breathy voice, Korean tense stops) get an extra row each.'],
  ['Consonant sounds', 'Most consonants can\'t be heard clearly on their own, so they are played with a short "uh" (schwa) after them, shown by the ə that appears when you play one. Sibilants (s, z, sh and similar) can be held on their own, so they have nothing added. ŋ (as in sing) never starts a word, so its "uh" comes before it. Long (double) consonants are played between two a vowels (a-pp-a).'],
  ['Colours', 'Lighter = voiceless, darker = voiced. Where a language has no voicing contrast (Mandarin, Korean), colour shows aspiration instead. Blue shades separate oral and nasal vowels; diphthongs are a darker blue.'],
  ['Romanisation', 'Each language uses its standard romanisation (Pinyin, Hepburn, Revised Romanization, BGN/PCGN, ALA-LC, ISO 15919). The highlighted letters in a keyword are the ones that make the sound.'],
  ['Across varieties', 'Varieties of the same language (British, American, Australian English) keep each keyword in the same cell, so charts can be compared side by side.'],
]

export default function ChartInfo({ langData, onClose }) {
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const notes = langData.notes || []

  return createPortal(
    <div className="pc-info-backdrop" onClick={onClose}>
      <div
        className="pc-info"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pc-info-title"
        onClick={e => e.stopPropagation()}
      >
        <button className="pc-info-close" onClick={onClose} aria-label="Close">×</button>
        <h2 id="pc-info-title">About this chart</h2>

        {notes.length > 0 && (
          <section>
            <h3>{langData.name}</h3>
            <dl>
              {notes.map(n => (
                <div key={n.topic}>
                  <dt>{n.topic}</dt>
                  <dd>{n.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section>
          <h3>All charts</h3>
          <dl>
            {GENERAL_NOTES.map(([topic, text]) => (
              <div key={topic}>
                <dt>{topic}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>,
    document.body,
  )
}
