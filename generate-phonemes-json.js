// Run: node generate-phonemes-json.js   (also runs automatically before `npm run build`)
// Outputs: public/phonemes.json — fetched by the RaterSystemNew admin Script Generator.
// Each cell carries the exact audio filenames the app will request (from src/audioIds.js),
// so the admin never has to work them out itself.
import { LANGUAGE_DATA } from './src/languages.js'
import { phonemeAudioId, wordId, wordText } from './src/audioIds.js'
import { soundFrame, frameVariant, SCHWA } from './src/schwa.js'
import fs from 'fs'

function flattenCells(section) {
  if (section.list) return section.list.filter(Boolean)
  if (section.rows) return section.rows.flat().filter(Boolean)
  return []
}

const problems = []

// Same id must never mean two different symbols, across all languages
const idToIpa = new Map()

const out = {}

for (const [langCode, lang] of Object.entries(LANGUAGE_DATA)) {
  const wordIds = new Map()
  const pidFrame = new Map() // same filename must mean the same recording

  out[langCode] = {
    name: lang.name,
    flag: lang.flag,
    defaultVoice: lang.defaultVoice ?? 'female',
    sections: lang.sections.map(s => ({
      title: s.title,
      subtitle: s.subtitle ?? '',
      category: s.category ?? 'phoneme',
      cells: flattenCells(s).map(c => {
        const frame = soundFrame(c, s)
        const pid = phonemeAudioId(c.ipa, frameVariant(c))
        const fk = JSON.stringify(frame)
        if (pidFrame.has(pid) && pidFrame.get(pid) !== fk)
          problems.push(`${langCode}: ${pid} would need two recordings (frames ${pidFrame.get(pid)} and ${fk})`)
        pidFrame.set(pid, fk)
        if (idToIpa.has(pid) && idToIpa.get(pid) !== c.ipa)
          problems.push(`phoneme id "${pid}" used for both ${idToIpa.get(pid)} and ${c.ipa}`)
        idToIpa.set(pid, c.ipa)

        const isTone = s.category === 'tone'
        const wid = c.example && !isTone ? wordId(c.example) : ''
        if (wid) {
          const prev = wordIds.get(wid)
          if (prev && prev !== c.example)
            problems.push(`${langCode}: word id "${wid}" used for both "${prev}" and "${c.example}"`)
          wordIds.set(wid, c.example)
        }

        return {
          ipa:         c.ipa,
          example:     c.example ?? '',
          word:        c.example && !isTone ? wordText(c.example) : '',
          highlighted: c.highlighted ?? '',
          // sounds said around this one when recording, e.g. { before: '', after: 'ə' }
          frame,
          // optional: what the actor script prints as the sound (instead of the
          // highlighted letters), and a note to the actor
          ...(c.say && { say: c.say }),
          ...(c.actorNote && { actorNote: c.actorNote }),
          needsSchwa:  frame.after === SCHWA && !frame.before,
          // filenames without the "-{voice}.mp3" suffix
          phonemeFile: `${langCode}-phoneme-${pid}`,
          wordFile:    wid ? `${langCode}-word-${wid}` : '',
        }
      }),
    })).filter(s => s.cells.length > 0),
  }
}

if (problems.length) {
  console.error('Audio filename clashes — fix before building:\n  ' + problems.join('\n  '))
  process.exit(1)
}

fs.mkdirSync('public', { recursive: true })
fs.writeFileSync('public/phonemes.json', JSON.stringify(out, null, 2))
console.log(`Written public/phonemes.json (${Object.keys(out).length} languages, no filename clashes)`)
