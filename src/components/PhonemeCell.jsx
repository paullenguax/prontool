import React, { useState, useCallback, useMemo, forwardRef } from 'react'

// Splits an example like "八 bā (eight)" into the shown word and its gloss,
// and "fl[ee]ce" into highlighted parts.
function parseExample(highlighted, example) {
  const ex = example || ''
  const glossMatch = ex.match(/\s*\(([^)]*)\)\s*$/)
  const gloss = glossMatch ? glossMatch[1] : null
  const shown = glossMatch ? ex.slice(0, glossMatch.index) : ex
  if (!highlighted) return { word: shown, parts: null, gloss, prefix: null }
  // "八 bā" with highlight "[b]ā" → prefix "八 - " so the character still shows
  const plain = highlighted.replace(/[[\]]/g, '')
  const prefix = shown !== plain && shown.endsWith(plain)
    ? shown.slice(0, -plain.length).trim() + ' - '
    : null
  return { word: shown, parts: highlighted.split(/[[\]]/), gloss, prefix }
}

const PhonemeCell = forwardRef(function PhonemeCell({
  ipa, example, highlighted, description, frame = { before: '', after: '' }, audioVariant = '',
  language, voice, play, playing, subtype = 'oral', colour = subtype, compact = false,
  isFocused, onFocus, style,
}, ref) {
  const isPlaying = playing?.lang === language && playing?.id === ipa && playing?.type === 'phoneme'
    && (playing?.variant || '') === audioVariant
  const isWordPlaying = playing?.lang === language && playing?.id === example && playing?.type === 'word'
  const [showFrame, setShowFrame] = useState(false)
  const hasFrame = !!(frame.before || frame.after)
  const [wordActive, setWordActive] = useState(false)
  const [tooltip, setTooltip] = useState(false)

  const { word, parts, gloss, prefix } = useMemo(() => parseExample(highlighted, example), [highlighted, example])
  const tip = [description, gloss && `“${gloss}”`].filter(Boolean).join(' · ')
  const showWord = !compact && example && subtype !== 'tone'
  // Shrink long keywords (e.g. "おにいさん - oniisan") instead of cutting them off.
  // CJK/Hangul/kana glyphs are roughly twice as wide as Latin ones.
  const wordLen = [...((prefix || '') + (parts ? parts.join('') : word))]
    .reduce((n, ch) => n + (/[\u3000-\u9fff\uac00-\ud7af]/.test(ch) ? 1.9 : 1), 0)
  const sizeCls = wordLen > 16 ? ' pc-word--xlong' : wordLen > 14 ? ' pc-word--long' : ''

  const handlePhoneme = useCallback(() => {
    play(language, 'phoneme', ipa, voice, audioVariant)
    if (hasFrame) {
      setShowFrame(true)
      setTimeout(() => setShowFrame(false), 900)
    }
  }, [play, language, ipa, voice, audioVariant, hasFrame])

  const handleWord = useCallback(() => {
    play(language, 'word', example, voice)
    setWordActive(true)
    setTimeout(() => setWordActive(false), 700)
  }, [play, language, example, voice])

  const wordHot = wordActive || isWordPlaying

  const cls = [
    'pc-cell',
    `pc--${colour}`,
    isPlaying ? 'pc-cell--playing' : '',
    isFocused ? 'pc-cell--focus' : '',
  ].filter(Boolean).join(' ')

  return (
    <div
      ref={ref}
      className={cls}
      style={style}
      tabIndex={isFocused ? 0 : -1}
      onFocus={onFocus}
      onPointerEnter={() => setTooltip(true)}
      onPointerLeave={() => setTooltip(false)}
      role="button"
      aria-label={`${ipa}${example ? ', ' + example : ''}`}
    >
      {tooltip && tip && (
        <div className="pc-tooltip">
          <span className="pc-tooltip-ipa">{ipa}</span>{tip}
        </div>
      )}

      <button className="pc-sym" onClick={handlePhoneme} tabIndex={-1} aria-label={`Play ${ipa}`}>
        {/* The frame (e.g. the "uh" after p) flashes when the sound plays */}
        {frame.before && (
          <span className="pc-frame pc-frame--before" style={{ opacity: showFrame ? 1 : 0 }}>{frame.before}</span>
        )}
        <span className="pc-sym-text">{ipa}</span>
        {frame.after && (
          <span className="pc-frame" style={{ opacity: showFrame ? 1 : 0 }}>{frame.after}</span>
        )}
      </button>

      {showWord && (
        <button
          className={`pc-word${sizeCls}${wordHot ? ' pc-word--hot' : ''}`}
          onClick={handleWord}
          tabIndex={-1}
          aria-label={`Play word ${word}`}
        >
          {prefix && (sizeCls === ' pc-word--xlong'
            ? <>{prefix.replace(/\s*-\s*$/, '')}<br /></>
            : prefix)}
          {parts
            ? parts.map((p, i) => i % 2 === 1
                ? <span key={i} className="pc-word-hl">{p}</span>
                : <span key={i}>{p}</span>)
            : word}
        </button>
      )}
    </div>
  )
})

export default PhonemeCell
