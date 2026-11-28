import React, { useMemo, useState, useRef, useCallback } from 'react'
import PhonemeCell from './PhonemeCell.jsx'
import './PhonemicChart.css'

// ── Subtype per cell ────────────────────────────────────────────────────────
function cellSubtype(section, rowIdx) {
  if (section.category === 'tone') return 'tone'
  if (section.category === 'diphthong') return section.subtype || 'diphthong'
  if (section.category === 'vowel') return section.subtype || 'oral'
  if (section.rowSubtypes && rowIdx !== undefined) return section.rowSubtypes[rowIdx] ?? 'sonorant'
  if (section.subtype) return section.subtype
  return 'unvoiced'
}

// ── Legend ──────────────────────────────────────────────────────────────────
const LEGEND = [
  { subtype: 'oral',         label: 'Oral vowels'   },
  { subtype: 'nasal',        label: 'Nasal vowels'  },
  { subtype: 'diphthong',    label: 'Diphthongs'    },
  { subtype: 'unvoiced',     label: 'Voiceless'     },
  { subtype: 'voiced',       label: 'Voiced'        },
  { subtype: 'sonorant',     label: 'Sonorant'      },
  { subtype: 'tone',         label: 'Tones'         },
  { subtype: 'aspirated',    label: 'Aspirated'     },
  { subtype: 'unaspirated',  label: 'Unaspirated'   },
]

function usePresentSubtypes(sections) {
  return useMemo(() => {
    const seen = new Set()
    for (const sec of sections) {
      if (sec.category === 'tone') { seen.add('tone'); continue }
      if (sec.category === 'diphthong') { seen.add(sec.subtype || 'diphthong'); continue }
      if (sec.category === 'vowel') { seen.add(sec.subtype || 'oral'); continue }
      if (sec.rowSubtypes) sec.rowSubtypes.forEach(s => seen.add(s))
      else seen.add('unvoiced')
    }
    return LEGEND.filter(l => seen.has(l.subtype))
  }, [sections])
}

// ── Build navigation grid ───────────────────────────────────────────────────
// Each row: { region: 'left'|'right'|'full', cells: (entry|null)[] }
// entry = { key, cell, subtype }
function buildNavRows(sections, leftSiSet, rightSiSet) {
  return sections.flatMap((section, si) => {
    const region = leftSiSet.has(si) ? 'left' : rightSiSet.has(si) ? 'right' : 'full'
    if (section.rows) {
      const colCount = Math.max(...section.rows.map(r => r.length))
      return section.rows.map((row, ri) => {
        const subtype = cellSubtype(section, ri)
        const padded = [...row, ...Array(Math.max(0, colCount - row.length)).fill(null)]
        return {
          region,
          cells: padded.map((cell, ci) =>
            cell ? { key: `${si}-${ri}-${ci}`, cell, subtype } : null
          ),
        }
      })
    }
    if (section.list) {
      const subtype = cellSubtype(section)
      return [{ region, cells: section.list.map((cell, ci) => ({ key: `${si}-0-${ci}`, cell, subtype })) }]
    }
    return []
  })
}

// ── Arrow-key helpers ───────────────────────────────────────────────────────
function nextInRow(cells, fromCol, dir) {
  let c = fromCol + dir
  while (c >= 0 && c < cells.length) { if (cells[c]) return c; c += dir }
  return null
}

function firstCol(cells) { return cells.findIndex(c => c) }

function lastCol(cells) {
  for (let i = cells.length - 1; i >= 0; i--) if (cells[i]) return i
  return -1
}

// Returns all navRow indices belonging to a region, in order
function regionIndices(navRows, region) {
  return navRows.map((r, i) => r.region === region ? i : -1).filter(i => i >= 0)
}

// Move up/down within a region, returning [navRowIdx, col] or null
function nextInRegion(navRows, curNavRow, curCol, dir, region) {
  const idxs = regionIndices(navRows, region)
  const posInRegion = idxs.indexOf(curNavRow)
  const nextPos = posInRegion + dir
  if (nextPos < 0 || nextPos >= idxs.length) return null
  const targetRow = idxs[nextPos]
  const cells = navRows[targetRow].cells
  if (curCol < cells.length && cells[curCol]) return [targetRow, curCol]
  let lo = curCol - 1, hi = curCol + 1
  while (lo >= 0 || hi < cells.length) {
    if (lo >= 0 && cells[lo]) return [targetRow, lo]
    if (hi < cells.length && cells[hi]) return [targetRow, hi]
    lo--; hi++
  }
  return null
}

// ── Main chart ──────────────────────────────────────────────────────────────
export default function PhonemicChart({ language, langData, voice, play, playing, compact = false }) {
  const sections = langData.sections
  const legend = usePresentSubtypes(sections)

  // Split sections by visual column — drives both layout and nav
  // Sections may set `column: "left"|"right"` to override the category-based default.
  const { leftSections, rightSections, fullSections, leftSiSet, rightSiSet } = useMemo(() => {
    const left  = sections.map((s, i) => [s, i]).filter(([s]) =>
      s.column === 'left'  || (!s.column && s.category === 'vowel'))
    const right = sections.map((s, i) => [s, i]).filter(([s]) =>
      s.column === 'right' || (!s.column && (s.category === 'diphthong' || s.category === 'tone')))
    const full  = sections.map((s, i) => [s, i]).filter(([s]) =>
      !s.column && s.category !== 'vowel' && s.category !== 'diphthong' && s.category !== 'tone')
    return {
      leftSections: left,
      rightSections: right,
      fullSections: full,
      leftSiSet: new Set(left.map(([, i]) => i)),
      rightSiSet: new Set(right.map(([, i]) => i)),
    }
  }, [sections])

  const navRows = useMemo(
    () => buildNavRows(sections, leftSiSet, rightSiSet),
    [sections, leftSiSet, rightSiSet]
  )

  const [focusedKey, setFocusedKey] = useState(null)
  const cellRefs = useRef({})

  const focusCell = useCallback((rowIdx, colIdx) => {
    const entry = navRows[rowIdx]?.cells[colIdx]
    if (!entry) return
    setFocusedKey(entry.key)
    cellRefs.current[entry.key]?.focus()
  }, [navRows])

  const handleKeyDown = useCallback((e) => {
    const KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' ']
    if (!KEYS.includes(e.key)) return
    e.preventDefault()

    // Enter chart: focus first available cell
    if (focusedKey === null) {
      for (let r = 0; r < navRows.length; r++)
        for (let c = 0; c < navRows[r].cells.length; c++)
          if (navRows[r].cells[c]) { focusCell(r, c); return }
      return
    }

    // Find current position
    let curRow = -1, curCol = -1
    outer: for (let r = 0; r < navRows.length; r++) {
      for (let c = 0; c < navRows[r].cells.length; c++) {
        if (navRows[r].cells[c]?.key === focusedKey) { curRow = r; curCol = c; break outer }
      }
    }
    if (curRow === -1) return

    const region = navRows[curRow].region
    const cells  = navRows[curRow].cells

    if (e.key === 'ArrowRight') {
      const nc = nextInRow(cells, curCol, 1)
      if (nc !== null) {
        focusCell(curRow, nc)
      } else if (region === 'left') {
        // Cross to right column at same visual row (clamped)
        const li = regionIndices(navRows, 'left')
        const ri = regionIndices(navRows, 'right')
        if (ri.length > 0) {
          const vr = li.indexOf(curRow)
          const target = ri[Math.min(vr, ri.length - 1)]
          const fc = firstCol(navRows[target].cells)
          if (fc >= 0) focusCell(target, fc)
        }
      }
    } else if (e.key === 'ArrowLeft') {
      const nc = nextInRow(cells, curCol, -1)
      if (nc !== null) {
        focusCell(curRow, nc)
      } else if (region === 'right') {
        // Cross back to left column at same visual row (clamped)
        const li = regionIndices(navRows, 'left')
        const ri = regionIndices(navRows, 'right')
        if (li.length > 0) {
          const vr = ri.indexOf(curRow)
          const target = li[Math.min(vr, li.length - 1)]
          const lc = lastCol(navRows[target].cells)
          if (lc >= 0) focusCell(target, lc)
        }
      }
    } else if (e.key === 'ArrowDown') {
      const next = nextInRegion(navRows, curRow, curCol, 1, region)
      if (next) {
        focusCell(next[0], next[1])
      } else if (region === 'left' || region === 'right') {
        // Drop into full-width section
        const fi = regionIndices(navRows, 'full')
        if (fi.length > 0) {
          const fc = firstCol(navRows[fi[0]].cells)
          if (fc >= 0) focusCell(fi[0], fc)
        }
      }
    } else if (e.key === 'ArrowUp') {
      const next = nextInRegion(navRows, curRow, curCol, -1, region)
      if (next) {
        focusCell(next[0], next[1])
      } else if (region === 'full') {
        // Rise back to left column last row
        const li = regionIndices(navRows, 'left')
        if (li.length > 0) {
          const target = li[li.length - 1]
          const fc = firstCol(navRows[target].cells)
          if (fc >= 0) focusCell(target, fc)
        }
      }
    } else if (e.key === 'Enter') {
      const entry = navRows[curRow]?.cells[curCol]
      if (entry) play(language, 'phoneme', entry.cell.ipa, voice)
    } else if (e.key === ' ') {
      const entry = navRows[curRow]?.cells[curCol]
      if (entry?.cell.example && entry.subtype !== 'tone') {
        play(language, 'word', entry.cell.example, voice)
      }
    }
  }, [focusedKey, navRows, focusCell, play, language, voice])

  const hasVowelArea = leftSections.length > 0 || rightSections.length > 0

  const sectionBlock = ([sec, si]) => (
    <SectionBlock
      key={si}
      section={sec}
      si={si}
      language={language}
      voice={voice}
      play={play}
      playing={playing}
      focusedKey={focusedKey}
      setFocusedKey={setFocusedKey}
      cellRefs={cellRefs}
      compact={compact}
    />
  )

  return (
    <div
      className="chart-card"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="application"
      aria-label={`${langData.name} phonemic chart. Use arrow keys to navigate, Enter or Space to play.`}
    >
      {/* ── Header ── */}
      <div className="chart-header">
        <span className="chart-flag">{langData.flag}</span>
        <div className="chart-title">
          <div className="chart-subtitle">Interactive Phonemic Chart</div>
          <div className="chart-name">{langData.name}</div>
        </div>
      </div>

      {/* ── Sections ── */}
      <div className="chart-sections">
        {hasVowelArea && (
          <div className="chart-vowel-area">
            {leftSections.length > 0 && (
              <div className="chart-col">{leftSections.map(sectionBlock)}</div>
            )}
            {rightSections.length > 0 && (
              <div className="chart-col">{rightSections.map(sectionBlock)}</div>
            )}
          </div>
        )}
        {fullSections.map(sectionBlock)}
      </div>

      {/* ── Footer ── */}
      <div className="chart-footer">
        <div className="chart-legend">
          {legend.map(({ subtype, label }) => (
            <div key={subtype} className="legend-item">
              <div className={`legend-swatch swatch--${subtype}`} />
              <span className="legend-label">{label}</span>
            </div>
          ))}
        </div>
        <div className="chart-copyright">
          © Lenguax English Language Training, Testing &amp; Research Ltd.
        </div>
      </div>

      <div className="chart-kbd-hint" aria-hidden="true">
        <kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd> navigate
        &nbsp;&nbsp;
        <kbd>Enter</kbd> play phoneme
        &nbsp;&nbsp;
        <kbd>Space</kbd> play example word
      </div>
    </div>
  )
}

// ── Section block ───────────────────────────────────────────────────────────
function SectionBlock({ section, si, language, voice, play, playing, focusedKey, setFocusedKey, cellRefs, compact }) {
  const colCount = useMemo(() => {
    if (section.rows) return Math.max(...section.rows.map(r => r.length))
    return null
  }, [section])

  const renderRow = (row, rowIdx) => {
    const subtype = cellSubtype(section, rowIdx)
    const padded = colCount != null
      ? [...row, ...Array(Math.max(0, colCount - row.length)).fill(null)]
      : row

    return (
      <div key={rowIdx} className="section-row">
        {padded.map((cell, ci) => {
          const key = `${si}-${rowIdx}-${ci}`
          return cell ? (
            <PhonemeCell
              key={key}
              ref={el => { cellRefs.current[key] = el }}
              ipa={cell.ipa}
              example={cell.example}
              highlighted={cell.highlighted}
              description={cell.description}
              needsSchwa={cell.needsSchwa}
              subtype={subtype}
              language={language}
              voice={voice}
              play={play}
              playing={playing}
              compact={compact}
              isFocused={focusedKey === key}
              onFocus={() => setFocusedKey(key)}
            />
          ) : (
            <div key={`e-${ci}`} className="cell-empty" />
          )
        })}
      </div>
    )
  }

  return (
    <div className="chart-section">
      <div className="section-label">
        <span className="section-label-text">{section.title}</span>
      </div>
      <div className="section-rows">
        {section.rows && section.rows.map((row, ri) => renderRow(row, ri))}
        {section.list && renderRow(section.list, 0)}
      </div>
    </div>
  )
}
