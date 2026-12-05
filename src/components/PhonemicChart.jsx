import React, { useMemo, useState, useRef, useCallback } from 'react'
import PhonemeCell from './PhonemeCell.jsx'
import ChartInfo from './ChartInfo.jsx'
import { soundFrame, frameVariant } from '../schwa.js'
import { flagUrl } from '../flags.js'
import '@fontsource/noto-sans/400.css'
import '@fontsource/noto-sans/600.css'
import '@fontsource/oswald/500.css'
import './PhonemicChart.css'

// ── Subtype per cell (drives colour) ────────────────────────────────────────
function cellSubtype(section, rowIdx) {
  if (section.category === 'tone') return 'tone'
  if (section.rowSubtypes && rowIdx !== undefined) return section.rowSubtypes[rowIdx] ?? 'voiced'
  if (section.subtype) return section.subtype
  if (section.category === 'diphthong') return 'diphthong'
  if (section.category === 'vowel') return 'oral'
  return 'unvoiced'
}

// Sonorants are voiced; Storyline charts only distinguish voiced/unvoiced.
const COLOUR_OF = { sonorant: 'voiced' }
const colourOf = st => COLOUR_OF[st] || st

// Legend shows a contrast only when both sides of it appear in the chart.
// Diphthongs, tones and glides are identified by their section label instead.
const LEGEND_GROUPS = [
  [{ st: 'nasal', label: 'nasal' }, { st: 'oral', label: 'oral' }],
  [{ st: 'voiced', label: 'voiced' }, { st: 'unvoiced', label: 'unvoiced' }],
  [{ st: 'aspirated', label: 'aspirated' }, { st: 'unaspirated', label: 'unaspirated' }],
  [{ st: 'tense', label: 'tense' }, { st: 'lenis', label: 'lenis' }, { st: 'aspirated', label: 'aspirated' }],
]

function sectionRows(section) {
  return section.rows || (section.list ? [section.list] : [])
}

function useLegend(sections) {
  return useMemo(() => {
    const seen = new Set()
    sections.forEach(sec => sectionRows(sec).forEach((row, ri) => {
      if (row.some(Boolean)) seen.add(colourOf(cellSubtype(sec, ri)))
    }))
    return LEGEND_GROUPS.filter(g => g.every(({ st }) => seen.has(st)))
  }, [sections])
}

// ── Layout: place every section on one shared cell grid ─────────────────────
// A section may set `at: [row, col]` (1-based, in cells) to position itself.
// Otherwise: vowel sections stack top-left, diphthong/tone sections stack
// top-right, everything else runs full-width underneath.
function layoutSections(sections) {
  const items = sections.map((s, si) => {
    const rows = sectionRows(s)
    return { s, si, rows, h: rows.length, w: Math.max(0, ...rows.map(r => r.length)) }
  })
  const isLeft  = s => s.column === 'left'  || (!s.column && s.category === 'vowel')
  const isRight = s => s.column === 'right' || (!s.column && (s.category === 'diphthong' || s.category === 'tone'))

  const auto  = items.filter(it => !it.s.at)
  const left  = auto.filter(it => isLeft(it.s))
  const right = auto.filter(it => !isLeft(it.s) && isRight(it.s))
  const full  = auto.filter(it => !isLeft(it.s) && !isRight(it.s))

  const leftW  = Math.max(0, ...left.map(it => it.w))
  const rightW = Math.max(0, ...right.map(it => it.w))
  const fullW  = Math.max(0, ...full.map(it => it.w))
  const width  = Math.max(fullW, leftW + (right.length ? 1 + rightW : 0))

  let r = 1
  left.forEach(it => { it.row = r; it.col = 1; r += it.h })
  const leftH = r - 1
  r = 1
  right.forEach(it => { it.row = r; it.col = width - rightW + 1; r += it.h })
  r = Math.max(leftH, r - 1) + 1
  full.forEach(it => { it.row = r; it.col = 1; r += it.h })

  items.filter(it => it.s.at).forEach(it => { [it.row, it.col] = it.s.at })

  const cols = Math.max(0, ...items.map(it => it.col + it.w - 1))
  const rows = Math.max(0, ...items.map(it => it.row + it.h - 1))
  return { items, cols, rows }
}

// "English (British RP)" → ["English", "British RP"]; "Mandarin Chinese" → ["Mandarin", "Chinese"]
function nameLines(langData) {
  if (langData.displayName) return langData.displayName
  const m = langData.name.match(/^(.*?)\s*\((.*)\)\s*$/)
  if (m) return [m[1], m[2]]
  const words = langData.name.split(' ')
  return words.length === 2 ? words : [langData.name]
}

// ── Main chart ──────────────────────────────────────────────────────────────
export default function PhonemicChart({ language, langData, voice, play, playing, compact = false }) {
  const sections = langData.sections
  const legend = useLegend(sections)
  const layout = useMemo(() => layoutSections(sections), [sections])

  // Flat list of every cell with its grid position — drives rendering and arrow keys
  const entries = useMemo(() => layout.items.flatMap(it =>
    it.rows.flatMap((row, ri) => row.map((cell, ci) => cell && {
      key: `${it.si}-${ri}-${ci}`,
      cell,
      subtype: cellSubtype(it.s, ri),
      frame: soundFrame(cell, it.s),
      variant: frameVariant(cell),
      r: it.row + ri,
      c: it.col + ci,
    }).filter(Boolean))
  ), [layout])

  const [focusedKey, setFocusedKey] = useState(null)
  // ?info in the URL opens the notes on load (handy for linking straight to them)
  const [showInfo, setShowInfo] = useState(() => new URLSearchParams(window.location.search).has('info'))
  const closeInfo = useCallback(() => setShowInfo(false), [])
  const cellRefs = useRef({})

  const focusEntry = useCallback(entry => {
    if (!entry) return
    setFocusedKey(entry.key)
    cellRefs.current[entry.key]?.focus()
  }, [])

  const handleKeyDown = useCallback(e => {
    const KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' ']
    if (!KEYS.includes(e.key)) return
    // Leave the info button and its dialog alone. The dialog is a portal, so its
    // key events still bubble here through React although it's outside the chart.
    if (!e.currentTarget.contains(e.target) || e.target.closest('.pc-info-btn')) return
    e.preventDefault()

    const cur = entries.find(en => en.key === focusedKey)
    if (!cur) { focusEntry(entries[0]); return }

    // Press the cell's own buttons so keys give the same feedback as clicks
    // (frame flash, word highlight)
    if (e.key === 'Enter') {
      cellRefs.current[cur.key]?.querySelector('.pc-sym')?.click()
      return
    }
    if (e.key === ' ') {
      const wordBtn = cellRefs.current[cur.key]?.querySelector('.pc-word')
      if (wordBtn) wordBtn.click()
      // compact mode has no word button, but Space still plays the word
      else if (cur.cell.example && cur.subtype !== 'tone') play(language, 'word', cur.cell.example, voice)
      return
    }

    let best = null
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const dir = e.key === 'ArrowRight' ? 1 : -1
      for (const en of entries) {
        if (en.r !== cur.r || (en.c - cur.c) * dir <= 0) continue
        if (!best || Math.abs(en.c - cur.c) < Math.abs(best.c - cur.c)) best = en
      }
    } else {
      // Nearest row in that direction, then nearest column within it
      const dir = e.key === 'ArrowDown' ? 1 : -1
      for (const en of entries) {
        if ((en.r - cur.r) * dir <= 0) continue
        const dr = Math.abs(en.r - cur.r), dc = Math.abs(en.c - cur.c)
        if (!best) { best = en; continue }
        const br = Math.abs(best.r - cur.r), bc = Math.abs(best.c - cur.c)
        if (dr < br || (dr === br && dc < bc)) best = en
      }
    }
    focusEntry(best)
  }, [entries, focusedKey, focusEntry, play, language, voice])

  const flag = flagUrl(langData.flag)

  return (
    <div
      className={`pc-chart${compact ? ' pc-chart--compact' : ''}`}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="application"
      aria-label={`${langData.name} phonemic chart. Use arrow keys to navigate, Enter or Space to play.`}
    >
      <div className="pc-body">
        <div
          className="pc-grid"
          style={{
            gridTemplateColumns: `var(--pc-label-w) repeat(${layout.cols}, var(--pc-cell-w))`,
            gridTemplateRows: `repeat(${layout.rows}, var(--pc-row-h))`,
          }}
        >
          {layout.items.map(it => (
            <div
              key={`label-${it.si}`}
              className={`pc-label pc--${colourOf(cellSubtype(it.s, 0))}${it.h === 1 ? ' pc-label--short' : ''}`}
              style={{ gridRow: `${it.row} / span ${it.h}`, gridColumn: it.col }}
            >
              <span
                className="pc-label-text"
                style={{ width: `calc(${it.h} * var(--pc-row-h) - 6px)` }}
              >
                {it.s.title}
              </span>
            </div>
          ))}

          {entries.map(({ key, cell, subtype, frame, variant, r, c }) => (
            <PhonemeCell
              key={key}
              ref={el => { cellRefs.current[key] = el }}
              style={{ gridRow: r, gridColumn: c + 1 }}
              ipa={cell.ipa}
              example={cell.example}
              highlighted={cell.highlighted}
              description={cell.description}
              frame={frame}
              audioVariant={variant}
              subtype={subtype}
              colour={colourOf(subtype)}
              language={language}
              voice={voice}
              play={play}
              playing={playing}
              compact={compact}
              isFocused={focusedKey === key}
              onFocus={() => setFocusedKey(key)}
            />
          ))}
        </div>

        <aside className="pc-side">
          {flag
            ? <img className="pc-flag" src={flag} alt="" />
            : <span className="pc-flag-emoji">{langData.flag}</span>}
          <div className="pc-title">
            <div>Interactive</div>
            <div>Phonemic Chart</div>
          </div>
          <div className="pc-name">
            {nameLines(langData).map(l => <div key={l}>{l}</div>)}
          </div>
          <button
            type="button"
            className="pc-info-btn"
            onClick={() => setShowInfo(true)}
            data-html2canvas-ignore="true"
            title="How this chart was put together"
          >
            <span className="pc-info-icon" aria-hidden="true">i</span>
            About this chart
          </button>
          {legend.length > 0 && (
            <div className="pc-legend">
              {legend.map(group => (
                <div key={group[0].st} className="pc-legend-group">
                  {group.map(({ st, label }) => (
                    <div key={st} className="pc-legend-item">
                      <span className={`pc-legend-swatch pc--${st}`} />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>

      {showInfo && <ChartInfo langData={langData} onClose={closeInfo} />}

      <div className="pc-copyright">
        © Copyright Lenguax English Language Training, Testing &amp; Research Ltd. www.lenguax.com
      </div>

      <div className="pc-kbd-hint" aria-hidden="true" data-html2canvas-ignore="true">
        <kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd> navigate
        &nbsp;&nbsp;<kbd>Enter</kbd> play sound
        &nbsp;&nbsp;<kbd>Space</kbd> play example word
      </div>
    </div>
  )
}
