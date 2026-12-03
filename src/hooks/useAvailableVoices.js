import { useEffect, useState } from 'react'
import { ref, getDownloadURL } from 'firebase/storage'
import { storage } from '../firebase.js'
import { phonemeId, audioPath } from '../audioIds.js'

// Which voices have been recorded for a language? Storage can't be listed
// without signing in, so check whether the first few sounds exist per voice.
const VOICES = ['female', 'male']
const cache = new Map() // lang → Promise<string[]>

function probe(lang, langData) {
  const ipas = langData.sections
    .flatMap(s => (s.rows || [s.list]).flat())
    .filter(Boolean)
    .slice(0, 3)
    .map(c => c.ipa)
  const has = voice => Promise.any(
    ipas.map(ipa => getDownloadURL(ref(storage, audioPath(lang, 'phoneme', phonemeId(ipa), voice))))
  ).then(() => true, () => false)
  return Promise.all(VOICES.map(has)).then(ok => VOICES.filter((_, i) => ok[i]))
}

/** Returns the recorded voices for a language ([] until known or if none). */
export function useAvailableVoices(lang, langData) {
  const [voices, setVoices] = useState([])
  useEffect(() => {
    if (!lang || !langData) { setVoices([]); return }
    let live = true
    if (!cache.has(lang)) cache.set(lang, probe(lang, langData))
    cache.get(lang).then(v => { if (live) setVoices(v) })
    return () => { live = false }
  }, [lang, langData])
  return voices
}

/** The voice to actually use: the chosen one if recorded, else one that is. */
export function pickVoice(chosen, available, fallback) {
  if (available.includes(chosen)) return chosen
  return available[0] ?? fallback
}
